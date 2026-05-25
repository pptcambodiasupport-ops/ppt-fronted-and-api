import crypto from "crypto";

const ALGO = "aes-256-gcm";
const IV_LEN = 12;

// Validate and get key
const getKey = () => {
  const keyHex = process.env.QR_SECRET_KEY;
  if (!keyHex) {
    throw new Error("QR_SECRET_KEY is not defined in environment variables");
  }

  // Ensure it's a proper hex string (32 bytes = 64 hex chars)
  if (!/^[0-9a-f]{64}$/i.test(keyHex)) {
    throw new Error(
      "QR_SECRET_KEY must be a 64-character hex string (32 bytes)",
    );
  }

  return Buffer.from(keyHex, "hex");
};

let KEY;
try {
  KEY = getKey();
} catch (error) {
  console.error("Key initialization error:", error.message);
  // Generate a temporary key for development (remove in production!)
  if (process.env.NODE_ENV === "development") {
    console.warn("Using temporary development key!");
    KEY = crypto.randomBytes(32);
  }
}

export function encryptQR(payload) {
  try {
    if (!KEY) throw new Error("Encryption key not initialized");

    const iv = crypto.randomBytes(IV_LEN);
    const cipher = crypto.createCipheriv(ALGO, KEY, iv);

    let encrypted = cipher.update(JSON.stringify(payload), "utf8");
    encrypted = Buffer.concat([encrypted, cipher.final()]);

    const tag = cipher.getAuthTag();

    const result = Buffer.concat([iv, tag, encrypted]).toString("base64");
    console.log(`Encrypted successfully, length: ${result.length}`);
    return result;
  } catch (error) {
    console.error("Encrypt QR error:", error.message);
    return null;
  }
}

export function decryptQR(base64Data) {
  try {
    if (!KEY) throw new Error("Decryption key not initialized");
    if (!base64Data) throw new Error("No data provided");

    const data = Buffer.from(base64Data, "base64");

    // Minimum: IV (12) + GCM tag (16) = 28 bytes
    if (data.length < IV_LEN + 16) {
      console.error(`Data too short: ${data.length} < ${IV_LEN + 16}`);
      return null;
    }

    const iv = data.slice(0, IV_LEN);
    const tag = data.slice(IV_LEN, IV_LEN + 16);
    const encrypted = data.slice(IV_LEN + 16);

    const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
    decipher.setAuthTag(tag);

    const decrypted = Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]);

    return JSON.parse(decrypted.toString("utf8"));
  } catch (error) {
    console.error("Decrypt QR error:", error.message);
    return null;
  }
}

export function isValidQRData(data) {
  return data && data.id && data.bitrix_id;
}
