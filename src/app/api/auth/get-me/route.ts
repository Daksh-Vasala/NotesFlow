import pool from "@/lib/db";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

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

    return NextResponse.json({ data: res.rows[0] });
  } catch (error) {
    console.log("Error in get me: ", error);
    return NextResponse.json({
      message: "Internal server error",
    });
  }
}
