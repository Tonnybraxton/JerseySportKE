import { NextRequest } from "next/server";
import { products } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");

  let filtered = products;
  if (category) {
    filtered = products.filter((p) => p.category === category);
  }

  return Response.json({ products: filtered });
}
