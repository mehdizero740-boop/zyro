import { NextResponse } from "next/server";
import { FORMULES } from "@/types";

export async function GET() {
  return NextResponse.json(FORMULES);
}
