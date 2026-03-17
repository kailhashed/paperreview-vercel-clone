import crypto from "node:crypto";

export function generateToken() {
  // URL-safe token, ~32 chars, non-guessable
  return crypto.randomBytes(18).toString("base64url");
}

