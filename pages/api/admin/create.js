
import connectDB from "@/lib/dbConnect";
import { createAdmin } from "@/lib/auth";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  await connectDB();
  const { username, password } = req.body;

  const admin = await createAdmin(username, password);
  res.status(200).json({ message: "Admin created", admin });
}
