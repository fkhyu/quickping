import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  const { leaveTime, reason } = body;

  // Calculate arrival (+30 mins)
  const [hours, minutes] = leaveTime.split(":").map(Number);
  const totalMinutes = hours * 60 + minutes + 30;
  const arrivalHours = Math.floor(totalMinutes / 60) % 24;
  const arrivalMinutes = totalMinutes % 60;
  const arrivalTime = `${String(arrivalHours).padStart(2, "0")}:${String(
    arrivalMinutes
  ).padStart(2, "0")}`;

  // (Later we’ll send this via email/SMS)
  console.log(`Ping received: ${reason}, arriving at ${arrivalTime}`);

  return NextResponse.json({
    status: "ok",
    message: `Ping received. You’ll arrive at ${arrivalTime}.`,
    data: { reason, arrivalTime },
  });
}
