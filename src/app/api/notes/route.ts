import { getUserFromRequest } from "@/lib/auth";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { title, description } = await req.json();

    const user = await getUserFromRequest();

    const client = await pool.connect();

    const res = await pool.query(
      "INSERT INTO notes(title, description, user_id) VALUES ($1, $2, $3)",
      [title, description, user!.id],
    );

    client.release();

    return NextResponse.json({
      message: "Note created",
      data: res.rows[0]
    }, {status: 201})
  } catch (error) {
    console.log("Error in note post api: ", error);
    return NextResponse.json({
      message: "Internal server error",
    }, {status: 500})
  }
}

export async function GET() {
  try {
    const user = await getUserFromRequest();
    const client = await pool.connect();
    const res = await pool.query("SELECT * FROM notes WHERE user_id = $1", [user!.id]);
    client.release();
    
    return NextResponse.json({
      message: "Notes fetched",
      data: res.rows
    }, {status: 200})
  } catch (error) {
    console.log("Error in note get api: ", error);
    return NextResponse.json({
      message: "Internal server error",
    }, {status: 500})
  }
}