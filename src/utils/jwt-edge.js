import { jwtVerify } from "jose";

const secretKey = process.env.SESSION_SECRET;
if (!secretKey) {
  throw new Error("SESSION_SECRET is not defined");
}

const encodedKey = new TextEncoder().encode(secretKey);

export async function decrypt(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch {
    return null;
  }
}

// Get session from cookie
export const getSession = async (req) => {
  try {
    const token = req.cookies.get("session")?.value;
    const session = token ? await decrypt(token) : null;
    return session;
  } catch (error) {
    console.error("Error reading session:", error);
    return null;
  }
};
