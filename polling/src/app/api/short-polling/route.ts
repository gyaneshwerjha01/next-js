import { timeStamp } from "console";
import { NextResponse } from "next/server";

export async function GET() {
  const price = Math.floor(Math.random() * 100) + 100;

  return NextResponse.json({
    value: price,
    timeStamp: new Date().toLocaleTimeString(),
  });
}
