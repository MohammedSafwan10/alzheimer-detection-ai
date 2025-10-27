interface Step {
  title: string;
  description: string;
}

interface AnalysisStepperProps {
  steps: Step[];
  currentIndex: number;
}

export function AnalysisStepper({ steps, currentIndex }: AnalysisStepperProps) {
  return (
    <div className="glass-panel animate-fade-in p-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isActive = index === currentIndex;
          const isCompleted = index < currentIndex;

          return (
            <div key={index} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-all ${
                    isCompleted
                      ? 'bg-mint text-white shadow-lg'
                      : isActive
                        ? 'bg-neuro-600 text-white shadow-neuro'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isCompleted ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <span className="text-sm">{index + 1}</span>
                  )}
                </div>
                <div className="mt-2 hidden text-center md:block">
                  <p
                    className={`text-sm font-medium ${
                      isActive ? 'text-neuro-700' : isCompleted ? 'text-mint' : 'text-slate-500'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs text-slate-500">{step.description}</p>
                </div>
              </div>

              {index < steps.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 transition-all ${
                    isCompleted ? 'bg-mint' : 'bg-slate-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
