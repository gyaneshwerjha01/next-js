import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

export async function GET() {
  const delay = Math.floor(Math.random() * 3000) + 2000;

  await new Promise((resolve) => setTimeout(resolve, delay));

  const notificationCount = Math.floor(Math.random() * 10) + 1;

  return NextResponse.json({
    message: `New Notification (${notificationCount})`,
    timeStamp: new Date().toLocaleTimeString(),
  });
}
