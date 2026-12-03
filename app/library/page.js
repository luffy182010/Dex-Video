"use client";

import { useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import { EmptyState } from "@/components/States";
import { T, useSettings } from "@/components/Providers";
import { Icon } from "@/components/Sidebar";
import { useSavedVideos, useWatchHistory } from "@/lib/storage";

export default function LibraryPage() {
  const { historyConsent } = useSettings();
  const [tab, setTab] = useState("saved");
  const { saved, clear: clearSaved } = useSavedVideos();
  const { history, clear: clearHistory } = useWatchHistory();

  const isSaved = tab === "saved";
  const items = isSaved ? saved : history;

  return (
    <div className="page">
      <h1 className="page-title">
        <T k="library.title" />
      </h1>

      <div className="tabs">
        <button className={`chip${isSaved ? " active" : ""}`} onClick={() => setTab("saved")}>
          <T k="library.saved" />
        </button>
        <button className={`chip${!isSaved ? " active" : ""}`} onClick={() => setTab("history")}>
          <T k="library.history" />
        </button>

        {items.length > 0 && (
          <button className="btn tabs-clear" onClick={isSaved ? clearSaved : clearHistory}>
            <Icon name="trash" size={16} />
            <T k={isSaved ? "library.clearSaved" : "library.clearHistory"} />
          </button>
        )}
      </div>

      {!isSaved && historyConsent !== true && (
        <p className="notice">
          <T k="library.historyOff" />
        </p>
      )}

      {items.length === 0 ? (
        <EmptyState textKey={isSaved ? "library.emptySaved" : "library.emptyHistory"} />
      ) : (
        <div className="video-grid">
          {items.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  );
}

