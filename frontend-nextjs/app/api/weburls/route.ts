import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    console.log("GET request received");
    return NextResponse.json({ message: "Hello, world from GET!" });
}

export async function POST(request: NextRequest) {
    console.log("POST request received");
    const body = await request.json();
    const { urls } = body;
    return NextResponse.json({ message: "Hello, world from POST!" });
}
