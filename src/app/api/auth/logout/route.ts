import { NextResponse } from "next/server";

export async function POST() {
  try {
    const response = NextResponse.json({
      message: "Logged out successfully",
    })

    response.cookies.delete("token");
    return response;
  } catch (error) {
    console.log("Error in logout: ", error);
    return NextResponse.json({
      message: "Internal server error",
    });
  }
}
