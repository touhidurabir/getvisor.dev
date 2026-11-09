type Item = { label: string; href: string | null; primary?: boolean };

/** Placeholder for a download that isn't published yet: looks disabled, stays focusable. */
function ComingSoon({ what }: { what: string }) {
  return (
    <button type="button" className="btn" aria-disabled="true">
      <span className="sr-only">{what}: </span>
      Coming with the beta
    </button>
  );
}

/**
 * Download links from site.config. While none of a platform's files are out,
 * the row shows one "Coming with the beta" placeholder instead of several.
 */
export function DownloadButtons({ items, what }: { items: Item[]; what: string }) {
  if (items.every((i) => i.href === null)) return <ComingSoon what={what} />;
  return (
    <>
      {items.map((i) =>
        i.href === null ? (
          <ComingSoon key={i.label} what={i.label} />
        ) : (
          <a key={i.label} className={i.primary ? "btn btn-primary" : "btn"} href={i.href}>
            {i.label}
          </a>
        ),
      )}
    </>
  );
}
