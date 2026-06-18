import { cookies } from "next/headers";
import * as jose from "jose";
<<<<<<< HEAD
import prisma from "@/services/prisma";

=======

// Types
type UserSession = {
  id: string;
  username: string;
  role: string;
};

// Secret key for JWT
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }
  return new TextEncoder().encode(secret);
};

<<<<<<< HEAD
=======
// Generate JWT token
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
export async function generateToken(payload: UserSession): Promise<string> {
  const secret = getJwtSecret();

  return await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(secret);
}

<<<<<<< HEAD
=======
// Verify JWT token
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
export async function verifyToken(token: string): Promise<UserSession | null> {
  try {
    const secret = getJwtSecret();
    const { payload } = await jose.jwtVerify(token, secret);

<<<<<<< HEAD
    const user = await prisma.user.findUniqueOrThrow({
      where: {
        id: Number(payload.id),
      },
      include: {
        refresh_token: true,
      },
    });

    if (user.refresh_token?.token !== token) {
      return null;
    }

    return payload as UserSession;
  } catch (error) {
=======
    return payload as UserSession;
  } catch (error) {
    console.error("Token verification error:", error);
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
    return null;
  }
}

<<<<<<< HEAD
export async function invalidateToken(token: string) {
  await prisma.refreshToken.delete({
    where: {
      token: token,
    },
  });
}

=======
// Get user session from cookies
>>>>>>> b4ab048d5dd69c12fffc39fae8ba256fd7af786b
export async function getSession(): Promise<UserSession | null> {
  const token = (await cookies()).get("auth-token")?.value;

  if (!token) {
    return null;
  }

  return await verifyToken(token);
}
