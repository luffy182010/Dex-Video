
import Link from "next/link";
import { notFound } from "next/navigation";

const SITE = "RIO VIDEO";

const DOCS = {
  privacy: {
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      {
        heading: "Overview",
        body: [
          `${SITE} is an independent video discovery site. Videos and video information come from YouTube, and videos are played with the official YouTube embedded player. This policy explains what is stored and what is not.`,
        ],
      },
      {
        heading: "YouTube API Services",
        body: [
          `${SITE} uses YouTube API Services. By using ${SITE} you also agree to be bound by the YouTube Terms of Service (https://www.youtube.com/t/terms).`,
          "Google's Privacy Policy applies to data handled by Google and YouTube: https://policies.google.com/privacy",
          "When the YouTube player is shown, YouTube may set cookies or collect data according to its own policies.",
        ],
      },
      {
        heading: "Data stored on your device",
        body: [
          "Saved videos, watch history, recent searches, theme and language are stored only in your browser (localStorage). They are never sent to our servers.",
          "Watch history is recorded only after you agree to it, and you can turn it off or delete it at any time in Settings.",
        ],
      },
      {
        heading: "Signing in with Google",
        body: [
          "Signing in is optional. If you sign in, we request read-only access to your YouTube account (the youtube.readonly scope) only to show the channels you subscribe to.",
          "We never see your Google password. Access tokens are kept inside an encrypted, HTTP-only session cookie and are not stored in a database.",
          "You can revoke access at any time at https://myaccount.google.com/permissions and by signing out.",
        ],
      },
      {
        heading: "What we do not do",
        body: [
          "We do not sell personal data, download or re-host videos, or remove YouTube branding or advertisements.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about this policy can be sent to the site owner using the contact details published on this site."],
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "December 2026",
    sections: [
      {
        heading: "Acceptance",
        body: [`By using ${SITE} you agree to these terms and to the YouTube Terms of Service (https://www.youtube.com/t/terms).`],
      },
      {
        heading: "Content",
        body: [
          "All videos, titles, thumbnails and descriptions belong to their owners and are provided by YouTube. We do not host any video files.",
          "Videos are played in the official YouTube player. Some videos cannot be embedded because their owners do not allow it.",
        ],
      },
      {
        heading: "Acceptable use",
        body: [
          "Do not attempt to download, copy, or redistribute videos from this site, bypass access restrictions, or misuse the service.",
        ],
      },
      {
        heading: "Availability",
        body: [
          `${SITE} depends on YouTube API Services and is provided "as is". Features may be limited or unavailable when API quota is reached or when YouTube changes its services.`,
        ],
      },
      {
        heading: "Changes",
        body: ["We may update these terms from time to time. Continued use of the site means you accept the updated terms."],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(DOCS).map((doc) => ({ doc }));
}

export async function generateMetadata({ params }) {
  const { doc } = await params;
  return { title: DOCS[doc]?.title || "Legal" };
}

export default async function LegalPage({ params }) {
  const { doc } = await params;
  const content = DOCS[doc];
  if (!content) notFound();

  const other = doc === "privacy" ? "terms" : "privacy";

  return (
    <div className="page page-narrow">
      <article className="prose">
        <h1>{content.title}</h1>
        <p className="muted">Last updated: {content.updated}</p>
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p>
          <Link href={`/legal/${other}`} className="link">
            {DOCS[other].title}
          </Link>
        </p>
      </article>
    </div>
  );
}
