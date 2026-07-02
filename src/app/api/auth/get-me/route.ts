import pool from "@/lib/db";
import { NextResponse } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";

type AuthPayload = JwtPayload & { id: number; email: string };

export async function GET() {
  try {
    const user = await getUserFromRequest();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const res = await pool.query(
      "select id, name, email from users where id = $1",
      [user.id],
    );

    return NextResponse.json(res.rows[0]);
  } catch (error) {
    console.log("Error in get me: ", error);
    return NextResponse.json({
      message: "Internal server error",
    });
  }
}

async function getUserFromRequest(): Promise<AuthPayload | null> {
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
