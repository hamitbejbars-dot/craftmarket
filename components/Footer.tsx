export default function Footer() {
  return (
    <footer id="contacts" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">CraftMarket</p>
          <p className="mt-2 text-sm text-white/75">Demonstration marketplace of handmade products. No real payments.</p>
        </div>
        <address className="text-sm not-italic text-white/75">
          <p className="font-semibold text-white">Contacts</p>
          <p className="mt-2">Petropavlovsk, Kazakhstan</p>
          <p><a href="mailto:sanzarbajkanov952@gmail.com">sanzarbajkanov952@gmail.com</a></p>
        </address>
        <div className="text-sm text-white/75">
          <p className="font-semibold text-white">Project</p>
          <p className="mt-2">Author: Baikanov Sanzhar</p>
          <p><a href="https://github.com/hamitbejbars-dot/craftmarket" target="_blank" rel="noreferrer">GitHub repository</a></p>
        </div>
      </div>
      <p className="border-t border-white/15 py-4 text-center text-xs text-white/60">© 2026 CraftMarket — student project, NKU International Campus</p>
    </footer>
  );
}
