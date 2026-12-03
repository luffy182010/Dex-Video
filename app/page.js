import CategoryChips from "@/components/CategoryChips";
import VideoGrid from "@/components/VideoGrid";
import { ErrorState } from "@/components/States";
import { T } from "@/components/Providers";
import { loadVideos } from "@/lib/youtube";

// Rendered on every request; YouTube responses are still cached for an hour (saves quota).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  let result;
  try {
    result = await loadVideos({ type: "popular" });
  } catch (error) {
    return (
      <div className="page">
        <CategoryChips />
        <ErrorState message={error.message} />
      </div>
    );
  }

  return (
    <div className="page">
      <CategoryChips />
      <h1 className="page-title">
        <T k="home.popular" />
      </h1>
      <VideoGrid
        key="popular"
        initialItems={result.items}
        initialToken={result.nextPageToken}
        source={{ type: "popular" }}
      />
    </div>
  );
}
