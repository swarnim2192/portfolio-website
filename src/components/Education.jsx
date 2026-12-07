export default function Education() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Education</h2>
      <article className="mt-6 rounded-2xl border border-slate-200 dark:border-white/10 p-6 bg-white dark:bg-white/[0.04] shadow-sm flex items-center gap-4">
        <img
          src={process.env.PUBLIC_URL + "/txstlogo.jpg"}
          alt="Texas State University logo"
          className="w-14 h-14 rounded-full object-cover ring-2 ring-sky-500/30"
          loading="lazy"
          decoding="async"
        />
        <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Texas State University</h3>
            <p className="text-slate-600 dark:text-slate-300">B.S. in Computer Science · Minors in Data Analytics & Applied Mathematics</p>
          </div>
          <span className="text-sm text-slate-500 dark:text-slate-400 sm:whitespace-nowrap">May 2026 • San Marcos, TX</span>
        </div>
      </article>
    </div>
  );
}
