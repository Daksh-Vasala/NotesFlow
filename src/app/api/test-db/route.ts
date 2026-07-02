import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET (){
  try {
    const client = await pool.connect();
    console.log("Connected ot postgres sql");
    client.release();
    return NextResponse.json({
      message: "Database connected successfully"
    })    
  } catch (error) {
    console.log(error)
  }
}