import { NextResponse } from 'next/server';
import { startSession, stopSession } from '../../../store';

export async function POST(req: Request) {
  try {
    const { action } = await req.json();
    if (action === "start") {
      return NextResponse.json(startSession());
    } else if (action === "stop") {
      return NextResponse.json(stopSession());
    }
    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
