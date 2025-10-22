export const Footer = () => (
  <footer className="relative border-t border-white/5 bg-slate-950/90">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <span className="text-white">© {new Date().getFullYear()} devexly.</span>
        <span>Shipping high quality outcomes today to buy velocity tomorrow.</span>
      </div>
      <div className="flex items-center gap-6">
        <a
          href="mailto:contact@devexly.org"
          className="transition-colors duration-300 hover:text-white"
        >
          contact@devexly.org
        </a>
        <a
          href="https://github.com/devexly"
          className="transition-colors duration-300 hover:text-white"
        >
          GitHub
        </a>
        <a
          href="/privacy.html"
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-300 hover:text-white"
        >
          Privacy
        </a>
        <a
          href="/terms.html"
          target="_blank"
          rel="noreferrer"
          className="transition-colors duration-300 hover:text-white"
        >
          Terms
        </a>
      </div>
    </div>
  </footer>
);
