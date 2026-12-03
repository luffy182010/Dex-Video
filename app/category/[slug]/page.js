
import { notFound } from "next/navigation";
import CategoryChips from "@/components/CategoryChips";
import VideoGrid from "@/components/VideoGrid";
import { ErrorState } from "@/components/States";
import { T } from "@/components/Providers";
import { getCategory } from "@/lib/categories";
import { translate } from "@/lib/i18n";
import { loadVideos } from "@/lib/youtube";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  return { title: category ? translate("en", category.labelKey) : "Category" };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  let result;
  try {
    result = await loadVideos({ type: "category", category: slug });
  } catch (error) {
    return (
      <div className="page">
        <CategoryChips active={slug} />
        <ErrorState message={error.message} />
      </div>
    );
  }

  return (
    <div className="page">
      <CategoryChips active={slug} />
      <h1 className="page-title">
        <T k={category.labelKey} />
      </h1>
      <VideoGrid
        key={slug}
        initialItems={result.items}
        initialToken={result.nextPageToken}
        source={{ type: "category", category: slug }}
      />
    </div>
  );
}
