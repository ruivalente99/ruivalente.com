import { NextResponse } from 'next/server';
import experienceData from '@/lib/data/dark-side/experience.json';

export async function GET() {
  try {
    return NextResponse.json(experienceData.experiences);
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch experiences' },
      { status: 500 }
    );
  }
}