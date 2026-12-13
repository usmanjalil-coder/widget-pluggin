export default function DelayedLoadingIndicator({ visible }) {
  if (!visible) return null;

  return (
    <div role="status" className="inline-flex items-center justify-center">
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-muted-foreground/60 motion-reduce:hidden"
      />
      <span className="hidden text-xs text-muted-foreground motion-reduce:inline">Loading...</span>
    </div>
  );
}
