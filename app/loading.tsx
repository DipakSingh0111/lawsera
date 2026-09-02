export default function Loading() {
  return (
    <div className="flex-1 w-full bg-[#f7f5f2]" aria-busy="true" aria-live="polite">
      <div className="w-full bg-[#0a2f2c] ls-page-banner" />
      <div className="ls-container ls-section space-y-6">
        <div className="h-8 w-full max-w-xl rounded bg-[#e8e4dc] animate-pulse" />
        <div className="h-4 w-full max-w-2xl rounded bg-[#ebe7e0] animate-pulse" />
        <div className="h-4 w-full max-w-xl rounded bg-[#ebe7e0] animate-pulse" />
        <div className="h-4 w-full max-w-lg rounded bg-[#ebe7e0] animate-pulse" />
      </div>
    </div>
  );
}
