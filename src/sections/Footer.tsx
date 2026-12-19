import { ArrowRight } from '../components/Section';

export default function Footer() {
  return (
    <footer className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-between gap-3 px-4 sm:px-8">
      <div className="flex w-full flex-wrap justify-between gap-3 border-t border-neutral-200 pt-6 pb-10 text-[13px] text-neutral-600">
        <span>© 2026 Daniel Manjares</span>
        <a href="#top" className="inline-flex items-center gap-1 hover:text-neutral-900">
          Back to top <ArrowRight className="size-3.5 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
