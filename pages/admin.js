import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import mongoose from "mongoose";
import Order from "@/models/Order";

// ✅ DB fetch for SSR
export async function getServerSideProps() {
  await mongoose.connect(process.env.MONGODB_URI);
  const orders = await Order.find().sort({ createdAt: -1 }).lean();

  return {
    props: {
      initialOrders: JSON.parse(JSON.stringify(orders)),
    },
  };
}

export default function Admin({ initialOrders }) {
  const [orders, setOrders] = useState(initialOrders);
  const [filter, setFilter] = useState("all");
  const [filteredOrders, setFilteredOrders] = useState(initialOrders);
  const [columnFilters, setColumnFilters] = useState({
    customerName: "",
    email: "",
    items: "",
    status: "",
    date: "",
  });
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin-login");
    } else {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("/api/orders/list");
        const data = await res.json();
        setOrders(data);
        applyFilter(filter, data);
      } catch (err) {
        console.error("Error refreshing orders:", err);
      }
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    applyFilter(filter);
  }, [filter, orders, columnFilters]);

  const applyFilter = (filterType, baseOrders = orders) => {
    const now = new Date();
    let filtered = baseOrders;

    if (filterType === "today") {
      filtered = baseOrders.filter(
        (o) => new Date(o.createdAt).toDateString() === now.toDateString()
      );
    } else if (filterType === "week") {
      const weekAgo = new Date();
      weekAgo.setDate(now.getDate() - 7);
      filtered = baseOrders.filter(
        (o) => new Date(o.createdAt) >= weekAgo && new Date(o.createdAt) <= now
      );
    } else if (filterType === "month") {
      const monthAgo = new Date();
      monthAgo.setMonth(now.getMonth() - 1);
      filtered = baseOrders.filter(
        (o) => new Date(o.createdAt) >= monthAgo && new Date(o.createdAt) <= now
      );
    }

    // 🔍 Apply column filters (live search)
    filtered = filtered.filter((o) => {
      const itemNames = o.items.map((i) => i.name).join(" ").toLowerCase();
      const dateString = new Date(o.createdAt)
        .toLocaleString("en-IN", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
        .toLowerCase();

      return (
        o.customerName.toLowerCase().includes(columnFilters.customerName.toLowerCase()) &&
        o.email.toLowerCase().includes(columnFilters.email.toLowerCase()) &&
        itemNames.includes(columnFilters.items.toLowerCase()) &&
        o.status.toLowerCase().includes(columnFilters.status.toLowerCase()) &&
        dateString.includes(columnFilters.date.toLowerCase())
      );
    });

    setFilteredOrders(filtered);
  };

  const exportToCSV = () => {
    if (!filteredOrders.length) return alert("No orders to export");

    const headers = ["Customer Name,Email,Items,Total (₹),Status,Date"];
    const rows = filteredOrders.map(
      (o) =>
        `${o.customerName},${o.email},"${o.items
          .map((i) => `${i.name} (x${i.quantity})`)
          .join(", ")}",${o.totalAmount},${o.status},${new Date(
          o.createdAt
        ).toLocaleString()}`
    );

    const csvContent = [headers, ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orders_${filter}_${new Date()
      .toISOString()
      .split("T")[0]}.csv`;
    a.click();
  };

  const exportToPDF = () => {
    if (!filteredOrders.length) return alert("No orders to export");

    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Sweet Treats Bakery - Orders Report", 14, 20);
    doc.setFontSize(12);
    doc.text(`Report Type: ${filter.toUpperCase()}`, 14, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 36);

    const tableColumn = [
      "Customer Name",
      "Email",
      "Items",
      "Total (₹)",
      "Status",
      "Date",
    ];

    const tableRows = filteredOrders.map((o) => [
      o.customerName,
      o.email,
      o.items.map((i) => `${i.name} (x${i.quantity})`).join(", "),
      o.totalAmount,
      o.status,
      new Date(o.createdAt).toLocaleString(),
    ]);

    autoTable(doc, {
      startY: 45,
      head: [tableColumn],
      body: tableRows,
      theme: "striped",
      headStyles: { fillColor: [236, 72, 153] },
      styles: { fontSize: 10, cellPadding: 3 },
      margin: { left: 14, right: 14 },
    });

    doc.save(`orders_${filter}_${new Date().toISOString().split("T")[0]}.pdf`);
  };

  const downloadInvoice = (order) => {
    const doc = new jsPDF();

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Sweet Treats Bakery", 14, 20);

    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text("123 Main Street, City, India", 14, 28);
    doc.text("Email: hello@sweettreats.com | Phone: +91 9876543210", 14, 34);

    doc.setDrawColor(236, 72, 153);
    doc.line(14, 38, 196, 38);

    doc.setTextColor(0);
    doc.setFontSize(14);
    doc.text(`Invoice for: ${order.customerName}`, 14, 48);
    doc.setFontSize(12);
    doc.text(`Email: ${order.email}`, 14, 55);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`, 14, 62);
    doc.text(`Order ID: ${order._id}`, 14, 69);

    const itemRows = order.items.map((i) => {
  const priceValue = Number(i.price.replace(/[^\d.]/g, ""));
  return [
    i.name,
    i.quantity,
    `${priceValue}`,
    `${(i.quantity * priceValue).toFixed(2)}`,
  ];
});
    console.log("items", itemRows)
    
    autoTable(doc, {
      startY: 78,
      head: [["Item", "Qty", "Unit Price", "Total"]],
      body: itemRows,
      theme: "striped",
      headStyles: { fillColor: [236, 72, 153] },
      styles: { fontSize: 11 },
      margin: { left: 14, right: 14 },
    });

    const finalY = doc.lastAutoTable.finalY + 10;
    doc.setFontSize(14);
    doc.text(`Grand Total: ₹${order.totalAmount}`, 150, finalY, {
      align: "right",
    });

    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text(
      "Thank you for your order! We hope to see you again soon.",
      14,
      finalY + 10
    );

    doc.save(`invoice_${order._id}.pdf`);
  };

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-pink-700 mb-8 text-center">
        🍰 Sweet Treats Dashboard
      </h1>

      {/* Filter and Export Buttons */}
      <div className="flex justify-between mb-6 flex-wrap gap-2">
        <select
          value={filter}
          onChange={(e) => applyFilter(e.target.value)}
          className="border border-gray-300 p-2 rounded"
        >
          <option value="all">All Orders</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>

        <div>
          <button
            onClick={exportToCSV}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Export CSV
          </button>
          <button
            onClick={exportToPDF}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition ml-2"
          >
            Export PDF
          </button>
          <button
            onClick={() => {
              localStorage.removeItem("adminToken");
              router.push("/admin-login");
            }}
            className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 ml-2"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-lg p-4">
        <table className="w-full table-auto text-sm">
          <thead>
            <tr className="bg-pink-200 text-pink-900">
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Items</th>
              <th className="p-3 text-left">Total</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
            {/* 🔍 Column filter row */}
            <tr className="bg-pink-50">
              <th className="p-1">
                <input
                  type="text"
                  placeholder="Search..."
                  value={columnFilters.customerName}
                  onChange={(e) =>
                    setColumnFilters((f) => ({ ...f, customerName: e.target.value }))
                  }
                  className="border rounded p-1 w-full text-xs"
                />
              </th>
              <th className="p-1">
                <input
                  type="text"
                  placeholder="Search..."
                  value={columnFilters.email}
                  onChange={(e) =>
                    setColumnFilters((f) => ({ ...f, email: e.target.value }))
                  }
                  className="border rounded p-1 w-full text-xs"
                />
              </th>
              <th className="p-1">
                <input
                  type="text"
                  placeholder="Search items..."
                  value={columnFilters.items}
                  onChange={(e) =>
                    setColumnFilters((f) => ({ ...f, items: e.target.value }))
                  }
                  className="border rounded p-1 w-full text-xs"
                />
              </th>
              <th></th>
              <th className="p-1">
                <input
                  type="text"
                  placeholder="Search status..."
                  value={columnFilters.status}
                  onChange={(e) =>
                    setColumnFilters((f) => ({ ...f, status: e.target.value }))
                  }
                  className="border rounded p-1 w-full text-xs"
                />
              </th>
              <th className="p-1">
                <input
                  type="text"
                  placeholder="Search date..."
                  value={columnFilters.date}
                  onChange={(e) =>
                    setColumnFilters((f) => ({ ...f, date: e.target.value }))
                  }
                  className="border rounded p-1 w-full text-xs"
                />
              </th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-pink-50 transition"
                >
                  <td className="p-3">{order.customerName}</td>
                  <td className="p-3">{order.email}</td>
                  <td className="p-3">
                    {order.items.map((i) => (
                      <div key={i.name}>
                        {i.name} (x{i.quantity})
                      </div>
                    ))}
                  </td>
                  <td className="p-3 font-semibold">₹{order.totalAmount}</td>
                  <td className="p-3">
                    <select
                      value={order.status}
                      onChange={async (e) => {
                        const newStatus = e.target.value;
                        const res = await fetch("/api/orders/update", {
                          method: "PUT",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            id: order._id,
                            status: newStatus,
                          }),
                        });
                        if (res.ok) {
                          const updatedOrder = await res.json();
                          setOrders((prev) =>
                            prev.map((o) =>
                              o._id === order._id ? updatedOrder.order : o
                            )
                          );
                        } else {
                          alert("Failed to update status");
                        }
                      }}
                      className={`p-1 rounded border ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-700"
                          : order.status === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="p-3">
                    {new Date(order.createdAt).toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit",
                      hour12: true,
                    })}
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => downloadInvoice(order)}
                      className="bg-pink-600 text-white px-3 py-1 rounded hover:bg-pink-700 text-sm"
                    >
                      Invoice
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center text-gray-500 py-6 italic">
                  No orders found for this period.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
