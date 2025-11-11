import dbConnect from "@/lib/dbConnect";
import Order from "@/models/Order";

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === "GET") {
    const orders = await Order.find({});
    res.status(200).json({ success: true, orders });
  } else {
    res.status(405).json({ success: false });
  }
}
