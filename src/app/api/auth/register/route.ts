import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();
    if (!name || !email || !password) {
      return NextResponse.json({
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return NextResponse.json({
        message: "Password must be at least 6 characters",
      });
    }

    const client = pool.connect();

    const existingUser = await pool.query(
      "Select * from users where email = $1",
      [email],
    );
    console.log(existingUser.rowCount);
    if (existingUser.rowCount! > 0) {
      return NextResponse.json(
        {
          message: "User already exists with this email",
        },
        { status: 400 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const res = await pool.query(
      "insert into users (name, email, password) values ($1, $2, $3)",
      [name, email, hashedPassword],
    );

    const token = jwt.sign(
      {
        id: res.rows[0].id,
        email: res.rows[0].email,
      },
      process.env.JWT_SECRET!,
      {
        expiresIn: "3d",
      },
    );

    (await client).release;
    const response = NextResponse.json(
      {
        message: "User registered",
        data: res.rows[0],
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
    console.log("Error in register: ", error);
    return NextResponse.json({
      message: "Internal server error",
    });
  }
}
