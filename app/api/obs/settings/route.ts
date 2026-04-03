import { NextResponse } from 'next/server';
import { getState } from '../../../store';

export async function GET() {
  return NextResponse.json({ settings: getState().settings });
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    return NextResponse.json({ success: true, settings: data });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
