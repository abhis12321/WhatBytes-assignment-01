"use server";

import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const secretKey = process.env.SESSION_SECRET;

if (!secretKey) {
  throw new Error("SESSION_SECRET is not defined in environment variables");
}

const encodedKey = new TextEncoder().encode(secretKey);

// Encrypt JWT
export const encrypt = async (payload) => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(encodedKey);
};

// Decrypt JWT
export const decrypt = async (token) => {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.error("Failed to verify session:", error);
    return null;
  }
};

// Create session cookie
export const createSession = async (payload) => {
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
  const token = await encrypt({ ...payload, expiresAt });

  const cookieStore = await cookies(); // ✅ must await
  cookieStore.set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: expiresAt,
    path: "/",
  });
};

// Get session from cookie
export const getSession = async () => {
  try {
    const cookieStore = await cookies(); // ✅ must await
    const token = cookieStore.get("session")?.value;
    return await decrypt(token);
  } catch (error) {
    console.error("Error reading session:", error);
    return null;
  }
};

// Delete session
export const deleteSession = async () => {
  const cookieStore = await cookies(); // ✅ must await
  cookieStore.delete("session");
};

// "use server";
// import { jwtVerify, SignJWT } from "jose";
// import { cookies } from "next/headers";

// const secretKey = process.env.SESSION_SECRET;
// const encodedKey = new TextEncoder().encode(secretKey);

// export const encrypt = async (payload) => {
//   return new SignJWT(payload)
//     .setProtectedHeader({ alg: "HS256" })
//     .setIssuedAt()
//     .setExpirationTime("1d")
//     .sign(encodedKey);
// };

// export const decrypt = async (session) => {
//   try {
//     const { payload } = await jwtVerify(session, encodedKey, {
//       algorithms: ["HS256"],
//     });
//     return payload;
//   } catch (error) {
//     console.log("Failed to verify session", error);
//   }
// };

// export const createSession = async (payload) => {
//   const expiresAt = new Date(Date.now() + 1 * 24 * 60 * 60 * 1000);
//   const session = await encrypt({ payload, expiresAt });
//   (await cookies()).set("session", session, {
//     httpOnly: true,
//     secure: true,
//     expires: expiresAt,
//   });
// };

// export const getSession = async () => {
//   try {
//     const cookie = (await cookies().get("session"))?.value;
//     const session = await decrypt(cookie);
//     return session;
//   } catch (error) {
//     console.log(error);
//     return null;
//   }
// };

// export const deleteSession = async () => (await cookies()).delete("session");
