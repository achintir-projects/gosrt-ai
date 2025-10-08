import { NextResponse } from "next/server";
import policy from "@/mock_data/policy.json";

export async function GET() {
  return NextResponse.json(policy);
}