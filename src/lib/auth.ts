import jwt, {JwtPayload} from "jsonwebtoken"
import { cookies } from "next/headers";

type AuthPayload = JwtPayload & { id: number; email: string };

export async function getUserFromRequest(): Promise<AuthPayload | null> {
  const token = (await cookies()).get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    if (!decoded || typeof decoded === "string") return null;

    return decoded as AuthPayload;
  } catch (error) {
    console.log(error);
    return null;
  }
}
