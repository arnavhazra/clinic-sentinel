import { NextResponse } from "next/server";

function allowedOrigins() {
  return (process.env.SENTINEL_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function corsHeaders(origin?: string | null) {
  const allowed = origin ? allowedOrigins().includes(origin) : false;
  return {
    ...(allowed && origin ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {}),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export function json(data: unknown, status = 200, origin?: string | null) {
  return NextResponse.json(data, { status, headers: corsHeaders(origin) });
}

export function options(origin?: string | null) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(origin) });
}
