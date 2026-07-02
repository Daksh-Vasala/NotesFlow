import { getUserFromRequest } from "@/lib/auth";
import pool from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const user = await getUserFromRequest();
    const client = await pool.connect();
    const res = await pool.query(
      "SELECT * FROM notes WHERE id = $1 AND user_id = $2",
      [id, user!.id],
    );
    client.release();

    if(res.rows[0].length === 0){
      return NextResponse.json({
        message: "Note not found",
      }, {status: 404});
    }
    return NextResponse.json({
      message: "Note fetched",
      data: res.rows[0],
    }, {status: 200});
  } catch (error) {
    console.log("Error in note get api: ", error);
    return NextResponse.json({
      message: "Internal server error",
    }, {status: 500});
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { title, description } = await req.json();
    const { id } = await params;
    const user = await getUserFromRequest();

    const client = await pool.connect();
    const res = await pool.query(
      "UPDATE notes SET title= $1, description = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
      [title, description, id, user!.id],
    );
    client.release();

    return NextResponse.json({
      message: "Note updated",
      data: res.rows[0],
    }, {status: 200});
  } catch (error) {
    console.log("Error in note put api: ", error);
    return NextResponse.json({
      message: "Internal server error",
    }, {status: 500});
  }
}

export async function DELETE({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getUserFromRequest();

    const client = await pool.connect();
    const res = await pool.query(
      "DELETE notes WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, user!.id],
    );
    client.release();

    return NextResponse.json({
      message: "Note deleted",
      data: res.rows[0],
    }, {status: 200});
  } catch (error) {
    console.log("Error in note delete api: ", error);
    return NextResponse.json({
      message: "Internal server error",
    }, {status: 500});
  }
}
