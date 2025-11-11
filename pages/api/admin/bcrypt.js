import bcrypt from "bcrypt";
import bcryptjs from "bcryptjs";

const password = "Admin@123";

const hashBcrypt = await bcrypt.hash(password, 10);
const hashBcryptjs = await bcryptjs.hash(password, 10);

console.log("bcrypt hash:", hashBcrypt);
console.log("bcryptjs hash:", hashBcryptjs);

console.log("bcryptjs compare bcrypt hash:", await bcryptjs.compare(password, hashBcrypt)); // false
console.log("bcrypt compare bcryptjs hash:", await bcrypt.compare(password, hashBcryptjs)); // false
