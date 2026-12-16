import { useCallback, useState } from 'react';
import Section, { ArrowUpRight, expandButton, ExpandIcon } from '../components/Section';
import { sampleEditVideos, type SampleEditVideo } from '../data';

function FilmIcon() {
  return (
    <svg
      className="size-7 shrink-0 text-neutral-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4M7 12h10" />
    </svg>
  );
}

export function VideoCard({ video, showcase = false }: { video: SampleEditVideo; showcase?: boolean }) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const focusPlayer = useCallback((player: HTMLVideoElement | null) => player?.focus(), []);

  return (
    <article className={showcase ? "min-w-0" : "flex flex-col overflow-hidden rounded-2xl bg-neutral-50 sm:flex-row"}>
      <div className={`relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl bg-black ${showcase ? "" : "sm:w-2/5"}`}>
        {active ? <img
          src={video.thumbnail}
          className="absolute inset-0 size-full object-contain focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
          onError={() => setFailed(true)}
       
        /> : showcase ? (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${video.title}`}
            className="group absolute inset-0 grid size-full cursor-pointer place-items-center bg-black focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
          >
            {video.thumbnail && (
              <img src={video.thumbnail} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
            )}
            <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-full bg-white text-black motion-safe:transition-transform motion-safe:group-hover:scale-110">
              <svg className="ml-0.5 size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 grid size-full cursor-pointer place-items-center bg-black focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
          >
            {video.thumbnail && (
              <img
                src={video.thumbnail}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain"
              />
            )}
            <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-full bg-white text-black motion-safe:transition-transform motion-safe:group-hover:scale-110">
              <svg className="ml-0.5 size-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <div className={showcase ? "flex flex-wrap items-baseline justify-between gap-x-4 pt-3" : "flex min-w-0 flex-1 flex-col items-start justify-center gap-1.5 p-4 [overflow-wrap:anywhere] sm:p-5"}>
        <h3 className={`${showcase ? "text-xl" : "text-base"} font-semibold tracking-tight`}>{video.title}</h3>
        {video.description && (
          <p className="text-[13px] leading-relaxed text-neutral-600">{video.description}</p>
        )}
        {failed && (
          <p role="status" className="text-[13px] leading-relaxed text-neutral-600">
            This video couldn’t play here. Try opening it directly below.
          </p>
        )}
        {!showcase && (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${video.title} in a new tab`}
            className="inline-flex self-end py-2 items-center gap-1 text-[13px] font-semibold underline-offset-4 hover:underline"
          >
            Open video <ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default function SampleEditVideos() {
  const [expanded, setExpanded] = useState(false);
  const visibleVideos = expanded ? sampleEditVideos : sampleEditVideos.slice(0, 2);
  const remaining = sampleEditVideos.length - visibleVideos.length;

  return (
    <Section
      id="sample-edit-videos"
      title="Sample Edit Videos"
      delay={280}
      aside={
        <a href="/videos" className="inline-flex items-center gap-1 text-[13px] font-semibold underline-offset-4 hover:underline">
          View all videos <ArrowUpRight />
        </a>
      }
    >
      {sampleEditVideos.length > 0 ? (
        <>
          <div id="sample-edit-videos-list" className="space-y-3">
            {visibleVideos.map((video) => (
              <VideoCard key={video.url} video={video} />
            ))}
          </div>
          {(remaining > 0 || expanded) && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="sample-edit-videos-list"
                onClick={() => setExpanded((current) => !current)}
                className={expandButton}
              >
                {expanded ? 'Show less' : `Show ${remaining} more`}
                <ExpandIcon />
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center gap-4 rounded-2xl bg-neutral-50 px-5 py-8 sm:px-6">
          <FilmIcon />
          <div>
            <h3 className="text-base font-semibold tracking-tight">Video samples coming soon</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-neutral-600">
              Selected edits will appear here.
            </p>
          </div>
        </div>
      )}
    </Section>
  );
}
