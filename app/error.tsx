'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-6">
      <div className="text-center max-w-md">
        <h2 className="text-3xl font-bold text-fg mb-4">
          Something went wrong!
        </h2>
        <p className="text-fg/70 mb-6">
          We encountered an error while loading WellnessBase. Please try again.
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-accent hover:bg-accent/90 text-white rounded-lg transition-all duration-200 font-medium"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
