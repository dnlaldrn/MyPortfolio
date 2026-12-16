import PortfolioPage from '../components/PortfolioPage';
import Journey from '../sections/Journey';
import { profile, socials } from '../data';

export default function KnowMeMorePage() {
  return (
    <PortfolioPage title="Know me more">
      <p className="mb-12 max-w-[680px] text-base leading-relaxed text-neutral-700">{profile.bio}</p>

      <Journey />

      <section aria-labelledby="know-more-socials-title" className="mt-12 space-y-5">
        <h2 id="know-more-socials-title" className="mb-3 text-2xl font-semibold tracking-tight">Find me online</h2>
        <hr className="border-neutral-200" />
        <div className="grid gap-3 sm:grid-cols-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center gap-3 rounded-2xl bg-neutral-50 p-4 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
            >
              <img src={social.icon} alt="" className="size-9 shrink-0 object-contain" />
              <span className="min-w-0 [overflow-wrap:anywhere]">
                <span className="block text-sm font-semibold text-neutral-900">{social.name}</span>
                <span className="block text-[13px] text-neutral-600">{social.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </PortfolioPage>
  );
}
