import { upcomingMatches } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const matches = upcomingMatches
    .filter((m) => m.status === "upcoming")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return Response.json({ matches });
}
