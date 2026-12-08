export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="mx-auto flex min-h-[50vh] max-w-content items-center justify-center px-5">
      <span className="size-10 animate-spin rounded-full border-4 border-navy/15 border-t-orange" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
