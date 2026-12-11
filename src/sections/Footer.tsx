export default function Footer() {
  return (
    <footer className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-between gap-3 px-4 sm:px-8">
      <div className="flex w-full flex-wrap justify-between gap-3 border-t border-stone-200 pt-6 pb-10 text-[13px] text-stone-600">
        <span>© 2026 Daniel Manjares</span>
        <a href="#top" className="hover:text-stone-900">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
