
import Image from "next/image";
import Link from "next/link";
import { EmptyState, ErrorState } from "@/components/States";
import { T } from "@/components/Providers";
import { getAccessToken } from "@/lib/auth";
import { getSubscriptions } from "@/lib/youtube";

export const dynamic = "force-dynamic";
export const metadata = { title: "Subscriptions" };

export default async function SubscriptionsPage({ searchParams }) {
  const params = await searchParams;
  const pageToken = typeof params.pageToken === "string" ? params.pageToken : undefined;

  const accessToken = await getAccessToken();
  if (!accessToken) {
    return (
      <div className="page">
        <EmptyState
          titleKey="subs.signInTitle"
          textKey="subs.signInText"
          actionHref="/api/auth/signin?callbackUrl=%2Fsubscriptions"
          actionKey="subs.signIn"
        />
      </div>
    );
  }

  let result;
  try {
    result = await getSubscriptions(accessToken, pageToken);
  } catch (error) {
    return (
      <div className="page">
        <ErrorState message={error.message} />
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title">
        <T k="subs.title" />
      </h1>

      {result.items.length === 0 ? (
        <EmptyState textKey="subs.emptyText" />
      ) : (
        <div className="channel-grid">
          {result.items.map((channel) => (
            <a
              key={channel.id}
              className="channel-card"
              href={`https://www.youtube.com/channel/${channel.channelId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {channel.avatar && (
                <Image src={channel.avatar} alt="" width={88} height={88} unoptimized />
              )}
              <span>{channel.title}</span>
            </a>
          ))}
        </div>
      )}

      {result.nextPageToken && (
        <div className="load-more">
          <Link className="btn" href={`/subscriptions?pageToken=${encodeURIComponent(result.nextPageToken)}`}>
            <T k="subs.next" />
          </Link>
        </div>
      )}
    </div>
  );
}
