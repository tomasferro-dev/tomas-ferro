export function Heading({ n, title, children, id }: { n: string; title: string; children?: React.ReactNode; id?: string }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
      <div>
        <p className="label">{n} /</p>
        <h2 id={id} className="text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
        {children && <p className="mt-2 max-w-2xl text-muted">{children}</p>}
      </div>
    </div>
  );
}

export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex gap-2">
      {items.map((t) => <li key={t} className="chip whitespace-nowrap !px-3 !py-1.5 !text-xs">{t}</li>)}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line py-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label={label} role="region">
      <div className="marquee">{row(false)}{row(true)}</div>
    </div>
  );
}
