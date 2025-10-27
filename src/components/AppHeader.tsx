export function AppHeader() {
  return (
    <header className="animate-fade-in">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neuro-500 to-clarity shadow-neuro">
          <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h1 className="font-display text-4xl font-bold text-slateInk">
            Neuro<span className="text-neuro-600">Scope</span> AI
          </h1>
          <p className="text-sm text-slate-600">Multimodal Alzheimer's Disease Assessment</p>
        </div>
      </div>
      <p className="max-w-3xl text-base leading-relaxed text-slate-700">
        Advanced neuroimaging analysis powered by AI. Upload MRI brain scans and handwriting samples 
        for comprehensive Alzheimer's disease screening with severity classification.
      </p>
    </header>
  );
}
