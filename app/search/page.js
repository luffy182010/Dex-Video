
import Link from "next/link";
import VideoGrid from "@/components/VideoGrid";
import { EmptyState, ErrorState } from "@/components/States";
import { T } from "@/components/Providers";
import { loadVideos } from "@/lib/youtube";

export const dynamic = "force-dynamic";

const FILTERS = [
  { name: "order", labelKey: "filter.sort", prefix: "order", values: ["relevance", "date", "viewCount", "rating"], fallback: "relevance" },
  { name: "duration", labelKey: "filter.duration", prefix: "duration", values: ["any", "short", "medium", "long"], fallback: "any" },
  { name: "date", labelKey: "filter.date", prefix: "date", values: ["any", "today", "week", "month", "year"], fallback: "any" },
];

const first = (value) => (Array.isArray(value) ? value[0] : value) || "";

function buildHref(q, current, patch) {
  const next = { ...current, ...patch };
  const params = new URLSearchParams({ q });
  for (const [key, value] of Object.entries(next)) {
    if (value && value !== "any") params.set(key, value);
  }
  return `/search?${params.toString()}`;
}

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const q = first(params.q).trim();
  return { title: q || "Search" };
}

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const q = first(params.q).trim();

  if (!q) {
    return (
      <div className="page">
        <EmptyState titleKey="search.promptTitle" textKey="search.promptText" />
      </div>
    );
  }

  const current = { order: first(params.order), duration: first(params.duration), date: first(params.date) };

  let result;
  try {
    result = await loadVideos({
      type: "search",
      q,
      order: current.order,
      duration: current.duration,
      uploadDate: current.date,
    });
  } catch (error) {
    return (
      <div className="page">
        <ErrorState message={error.message} />
      </div>
    );
  }

  const source = {
    type: "search",
    q,
    order: current.order,
    duration: current.duration,
    uploadDate: current.date,
  };

  return (
    <div className="page">
      <h1 className="page-title">
        <T k="search.title" vars={{ q }} />
      </h1>

      <div className="filters">
        {FILTERS.map((filter) => (
          <div className="filter-row" key={filter.name}>
            <span className="filter-label">
              <T k={filter.labelKey} />
            </span>
            {filter.values.map((value) => {
              const active = (current[filter.name] || filter.fallback) === value;
              return (
                <Link
                  key={value}
                  href={buildHref(q, current, { [filter.name]: value })}
                  className={`chip chip-small${active ? " active" : ""}`}
                >
                  <T k={`${filter.prefix}.${value}`} />
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      <VideoGrid
        key={JSON.stringify(source)}
        initialItems={result.items}
        initialToken={result.nextPageToken}
        source={source}
        emptyTextKey="search.emptyText"
      />
    </div>
  );
}
