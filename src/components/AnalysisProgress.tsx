interface AnalysisProgressProps {
  isAnalyzing: boolean;
}

export function AnalysisProgress({ isAnalyzing }: AnalysisProgressProps) {
  if (!isAnalyzing) return null;

  return (
    <div className="glass-panel animate-fade-in overflow-hidden p-8">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="relative mb-6">
          <div className="h-20 w-20 animate-pulse-slow rounded-full bg-gradient-to-br from-neuro-400 to-clarity opacity-30"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg
              className="h-12 w-12 animate-spin text-neuro-600"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        </div>

        <h3 className="font-display text-xl font-semibold text-slateInk">Analyzing Images...</h3>
        <p className="mt-2 max-w-md text-sm text-slate-600">
          Our AI is processing your MRI scan and handwriting sample to detect Alzheimer's patterns. 
          This may take 15-30 seconds.
        </p>

        <div className="mt-6 w-full max-w-md space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neuro-500"></div>
            <span>Preprocessing images...</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neuro-500 animation-delay-200"></div>
            <span>Analyzing brain structure and atrophy patterns...</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neuro-500 animation-delay-400"></div>
            <span>Evaluating handwriting motor-cognitive markers...</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-neuro-500 animation-delay-600"></div>
            <span>Generating diagnosis and recommendations...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
