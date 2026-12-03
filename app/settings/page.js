"use client";

import { useState } from "react";
import Link from "next/link";
import { T, useSettings } from "@/components/Providers";
import { LANGUAGES } from "@/lib/i18n";
import { useRecentSearches, useSavedVideos, useWatchHistory } from "@/lib/storage";

export default function SettingsPage() {
  const { theme, language, historyConsent, update } = useSettings();
  const { clear: clearHistory } = useWatchHistory();
  const { clear: clearSaved } = useSavedVideos();
  const { clear: clearSearches } = useRecentSearches();
  const [done, setDone] = useState("");

  function run(name, action) {
    action();
    setDone(name);
    setTimeout(() => setDone(""), 2000);
  }

  return (
    <div className="page page-narrow">
      <h1 className="page-title">
        <T k="settings.title" />
      </h1>

      <section className="panel">
        <h2>
          <T k="settings.appearance" />
        </h2>
        <div className="segmented">
          <button className={theme === "dark" ? "active" : ""} onClick={() => update({ theme: "dark" })}>
            <T k="settings.dark" />
          </button>
          <button className={theme === "light" ? "active" : ""} onClick={() => update({ theme: "light" })}>
            <T k="settings.light" />
          </button>
        </div>
      </section>

      <section className="panel">
        <h2>
          <T k="settings.language" />
        </h2>
        <div className="segmented">
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              className={language === item.code ? "active" : ""}
              onClick={() => update({ language: item.code })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>
          <T k="settings.privacy" />
        </h2>
        <label className="switch-row">
          <input
            type="checkbox"
            checked={historyConsent === true}
            onChange={(event) => update({ historyConsent: event.target.checked })}
          />
          <span>
            <strong>
              <T k="settings.history" />
            </strong>
            <small>
              <T k="settings.historyHelp" />
            </small>
          </span>
        </label>

        <h3>
          <T k="settings.data" />
        </h3>
        <p className="muted">
          <T k="settings.dataHelp" />
        </p>
        <div className="actions">
          <button className="btn" onClick={() => run("history", clearHistory)}>
            <T k="settings.clearHistory" />
          </button>
          <button className="btn" onClick={() => run("saved", clearSaved)}>
            <T k="settings.clearSaved" />
          </button>
          <button className="btn" onClick={() => run("searches", clearSearches)}>
            <T k="settings.clearSearches" />
          </button>
          {done && (
            <span className="hint">
              <T k="settings.cleared" />
            </span>
          )}
        </div>

        <p className="muted">
          <T k="settings.youtube" />
        </p>
        <p className="muted">
          <T k="settings.legal" />{" "}
          <Link href="/legal/privacy" className="link">
            <T k="footer.privacy" />
          </Link>
          {" · "}
          <Link href="/legal/terms" className="link">
            <T k="footer.terms" />
          </Link>
        </p>
      </section>
    </div>
  );
}

