const {
  createHash,
  randomBytes,
  scrypt: scryptCallback,
  timingSafeEqual,
} = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(scryptCallback);
const saltLength = 16;
const keyLength = 64;

async function hashAdminPassword(password) {
  const salt = randomBytes(saltLength);
  const derivedKey = await scrypt(password, salt, keyLength);
  return `scrypt$${salt.toString("hex")}$${derivedKey.toString("hex")}`;
}

async function verifyAdminPassword(password, encodedHash) {
  if (typeof encodedHash !== "string") return false;

  const [algorithm, saltHex, keyHex, ...extra] = encodedHash.split("$");
  if (
    algorithm !== "scrypt" ||
    extra.length ||
    !/^[a-f\d]+$/i.test(saltHex || "") ||
    !/^[a-f\d]+$/i.test(keyHex || "")
  ) {
    return false;
  }

  const salt = Buffer.from(saltHex, "hex");
  const expectedKey = Buffer.from(keyHex, "hex");
  if (salt.length !== saltLength || expectedKey.length !== keyLength) return false;

  const actualKey = await scrypt(password, salt, keyLength);
  return timingSafeEqual(actualKey, expectedKey);
}

function safeEqualText(left, right) {
  const leftHash = createHash("sha256").update(left).digest();
  const rightHash = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftHash, rightHash);
}

module.exports = { hashAdminPassword, safeEqualText, verifyAdminPassword };
