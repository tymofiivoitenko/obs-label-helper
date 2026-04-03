import { NextResponse } from 'next/server';
import { applyCommand } from '../../../store';

export async function POST(req: Request) {
  try {
    const command = await req.json();
    return NextResponse.json(applyCommand(command));
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
