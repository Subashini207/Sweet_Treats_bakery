import bcrypt from "bcryptjs";
import Admin from "@/models/Admin";
import "@/lib/dbConnect";

export async function createAdmin(username, password) {
  const admin = new Admin({ username, password });
  await admin.save();
  return admin;
}

export async function verifyAdmin(username, password) {
  const admin = await Admin.findOne({ username });
  if (!admin) return false;

  const isMatch = await bcrypt.compare(password, admin.password);
  return isMatch ? admin : null;
}
