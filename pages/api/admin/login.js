import { verifyAdmin } from "@/lib/auth";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { username, password } = req.body;

  const admin = await verifyAdmin(username, password);
  if (!admin) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { username: admin.username },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );

  res.status(200).json({ token });
}
