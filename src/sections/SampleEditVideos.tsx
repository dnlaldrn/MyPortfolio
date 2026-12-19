import { useState } from 'react';
import Section, { ArrowRight, ArrowUpRight, card, expandButton, ExpandIcon, sectionLink } from '../components/Section';
import { mediaZoom } from '../components/ProjectCard';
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

// The whole card opens the video in a new tab (the files are hosted on Google Drive).
export function VideoCard({ video }: { video: SampleEditVideo }) {
  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${video.title} (opens in a new tab)`}
      className={`${card} group flex flex-col overflow-hidden`}
    >
      <div className="relative grid aspect-video place-items-center overflow-hidden border-b border-neutral-200 bg-black">
        {video.thumbnail && (
          <img src={video.thumbnail} alt="" loading="lazy" className={`absolute inset-0 size-full object-contain ${mediaZoom}`} />
        )}
        <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_4px_16px_rgb(0_0_0/0.3)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-110">
          <svg className="ml-0.5 size-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-3 p-4 sm:px-5">
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h3 className="text-base font-semibold tracking-tight">{video.title}</h3>
          {video.description && <p className="mt-1 text-[13px] leading-relaxed text-neutral-600">{video.description}</p>}
        </div>
        <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-[13px] font-semibold text-neutral-600 group-hover:text-black">
          Watch <ArrowUpRight />
        </span>
      </div>
    </a>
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
        <a href="/videos" className={sectionLink}>
          View all videos <ArrowRight />
        </a>
      }
    >
      {sampleEditVideos.length > 0 ? (
        <>
          <div id="sample-edit-videos-list" className="grid gap-4 sm:grid-cols-2">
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
