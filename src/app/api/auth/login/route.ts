import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        {
          message: "All fields are required",
        },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        {
          message: "Password must be at least 6 characters",
        },
        { status: 400 },
      );
    }

    const client = pool.connect();

    const user = await pool.query("Select * from users where email = $1", [
      email,
    ]);

    console.log(user);

    if (user.rowCount! == 0) {
      return NextResponse.json(
        {
          message: "User doesn't exists",
        },
        { status: 400 },
      );
    }

    const isMatch = await bcrypt.compare(password, user.rows[0].password);

    if (!isMatch) {
      return NextResponse.json(
        {
          message: "Invalid credientials",
        },
        { status: 400 },
      );
    }

    const token = jwt.sign(
      {
        id: user.rows[0].id,
        email: user.rows[0].email,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "3d",
      },
    );

    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    (await client).release;
    const response = NextResponse.json(
      {
        message: "User logged in",
        data: {
          id: user.rows[0].id,
          name: user.rows[0].name,
          email: user.rows[0].email,
        },
      },
      { status: 201 },
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      path: "/", // MUST HAVE
      sameSite: "lax",
      secure: false, // MUST be false in localhost
    });

    return response;
  } catch (error) {
    console.log("Error in login: ", error);
    return NextResponse.json({
      message: "Internal server error",
    });
  }
}
