
import { NextResponse } from "next/server";
import { loadVideos, YouTubeError } from "@/lib/youtube";

const TYPES = ["popular", "search", "category"];

// "Load more" endpoint used by components/VideoGrid.jsx
export async function GET(request) {
  const params = request.nextUrl.searchParams;
  const type = params.get("type") || "popular";
  const q = (params.get("q") || "").trim();

  if (!TYPES.includes(type)) {
    return NextResponse.json({ error: "Invalid type." }, { status: 400 });
  }
  if (type === "search" && !q) {
    return NextResponse.json({ error: "Missing search query." }, { status: 400 });
  }

  try {
    const data = await loadVideos({
      type,
      q,
      category: params.get("category") || undefined,
      pageToken: params.get("pageToken") || undefined,
      order: params.get("order") || undefined,
      duration: params.get("duration") || undefined,
      uploadDate: params.get("uploadDate") || undefined,
    });
    return NextResponse.json(data);
  } catch (error) {
    const known = error instanceof YouTubeError;
    return NextResponse.json(
      { error: known ? error.message : "Unexpected error." },
      { status: known ? error.status : 500 }
    );
  }
}
