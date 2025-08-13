import { NextResponse } from "next/server";

export async function GET(request) {
  return NextResponse.json({ name:"Anil",age:28,city:'noida'},{status:200});
}
