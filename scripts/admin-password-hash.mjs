// Makes the ADMIN_PASSWORD_HASH value for the admin portal.
// Usage: node scripts/admin-password-hash.mjs   (reads the password from stdin, so it stays out of shell history)
import { randomBytes, scryptSync } from "node:crypto";

let input = "";
process.stdin.on("data", (d) => (input += d));
process.stdin.on("end", () => {
  const password = input.replace(/\r?\n$/, "");
  if (!password) throw new Error("no password on stdin");
  const salt = randomBytes(16);
  console.log(`scrypt:${salt.toString("hex")}:${scryptSync(password, salt, 32).toString("hex")}`);
});
