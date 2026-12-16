import PortfolioPage from '../components/PortfolioPage';
import { VideoCard } from '../sections/SampleEditVideos';
import { sampleEditVideos } from '../data';

export default function VideosPage() {
  return (
    <PortfolioPage title="All sample videos" back="/#sample-edit-videos" description="Browse all of my sample edits.">
      <section aria-label="Sample edits" className="grid gap-x-6 gap-y-9 md:grid-cols-2">
        {sampleEditVideos.map((video) => <VideoCard showcase key={video.url} video={video} />)}
      </section>
    </PortfolioPage>
  );
}
