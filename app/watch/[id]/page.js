
import Image from "next/image";
import { notFound } from "next/navigation";
import YouTubePlayer from "@/components/YouTubePlayer";
import VideoActions from "@/components/VideoActions";
import { VideoCard, VideoStats } from "@/components/VideoCard";
import { ErrorState } from "@/components/States";
import { T } from "@/components/Providers";
import { getChannel, getRelatedVideos, getVideo } from "@/lib/youtube";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const video = await getVideo(id);
    if (!video) return { title: "Video" };
    return { title: video.title, description: video.description.slice(0, 160) };
  } catch {
    return { title: "Video" };
  }
}

export default async function WatchPage({ params }) {
  const { id } = await params;

  let video;
  try {
    video = await getVideo(id);
  } catch (error) {
    return (
      <div className="page">
        <ErrorState message={error.message} />
      </div>
    );
  }
  if (!video) notFound();

  // Channel info and related videos are optional: the page still works if they fail.
  const [channel, related] = await Promise.all([
    getChannel(video.channelId).catch(() => null),
    getRelatedVideos(video).catch(() => []),
  ]);

  // Only the fields the client components need.
  const clientVideo = {
    id: video.id,
    title: video.title,
    channelTitle: video.channelTitle,
    thumbnail: video.thumbnail,
    publishedAt: video.publishedAt,
    viewCount: video.viewCount,
    duration: video.duration,
  };

  return (
    <div className="page">
      <div className="watch">
        <section className="watch-main">
          {video.embeddable ? (
            <div className="player">
              <YouTubePlayer video={clientVideo} />
            </div>
          ) : (
            <div className="player player-blocked">
              <p>
                <T k="video.notEmbeddable" />
              </p>
            </div>
          )}

          <h1 className="watch-title">{video.title}</h1>
          <p className="watch-stats">
            <VideoStats video={video} />
          </p>

          <div className="watch-row">
            {channel && (
              <a
                className="channel"
                href={`https://www.youtube.com/channel/${channel.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {channel.avatar && (
                  <Image src={channel.avatar} alt="" width={44} height={44} unoptimized />
                )}
                <span>
                  <strong>{channel.title}</strong>
                  {channel.subscriberCount !== null && (
                    <small>
                      <T k="video.subscribers" vars={{ count: channel.subscriberCount }} />
                    </small>
                  )}
                </span>
              </a>
            )}
            <VideoActions video={clientVideo} />
          </div>

          <details className="description" open>
            <summary>
              <T k="video.description" />
            </summary>
            {video.description ? (
              <p>{video.description}</p>
            ) : (
              <p>
                <T k="video.noDescription" />
              </p>
            )}
          </details>
        </section>

        {related.length > 0 && (
          <aside className="watch-related">
            <h2>
              <T k="video.related" />
            </h2>
            <div className="related-list">
              {related.map((item) => (
                <VideoCard key={item.id} video={item} compact />
              ))}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
