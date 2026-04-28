import { NextResponse } from "next/server";

// hit http://localhost:3000/api/hello

export async function GET() {
    return NextResponse.json({ message: "Hello, World!" })
}

export async function POST(request: Request) {
    const body = await request.json()
    return NextResponse.json({message: `Hello ${body.name} from POST api`})
}