import { NextResponse } from "next/server";
import filing from "@/mock_data/filing.json";

export async function GET() {
  return NextResponse.json(filing);
}