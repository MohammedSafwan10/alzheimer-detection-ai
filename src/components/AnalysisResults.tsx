import type { AlzheimerAnalysis } from '../types/analysis';

interface AnalysisResultsProps {
  analysis: AlzheimerAnalysis;
  onDownloadText: () => void;
  onDownloadPdf: () => void;
  isExporting: boolean;
  onReset: () => void;
}

export function AnalysisResults({
  analysis,
  onDownloadText,
  onDownloadPdf,
  isExporting,
  onReset,
}: AnalysisResultsProps) {
  const getSeverityColor = (diagnosis: string): string => {
    switch (diagnosis) {
      case 'No Alzheimer\'s':
        return 'from-mint to-emerald-500';
      case 'Very Mild':
        return 'from-yellow-400 to-amber-500';
      case 'Mild':
        return 'from-orange-400 to-orange-500';
      case 'Moderate':
        return 'from-red-400 to-rose-500';
      case 'Severe':
        return 'from-cognitive-600 to-red-700';
      default:
        return 'from-slate-400 to-slate-500';
    }
  };



  return (
    <div className="animate-fade-in space-y-6">
      {/* Diagnosis Header */}
      <div className="glass-panel overflow-hidden">
        <div className={`bg-gradient-to-r ${getSeverityColor(analysis.diagnosis)} p-8 text-white`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold">Assessment Complete</h2>
            <div className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">{(analysis.overallConfidence * 100).toFixed(1)}% Confidence</span>
            </div>
          </div>
          <div className="mb-2 flex items-baseline gap-3">
            <span className="text-lg opacity-90">Diagnosis:</span>
            <span className="font-display text-4xl font-bold">{analysis.diagnosis}</span>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed opacity-90">{analysis.summaryText}</p>
        </div>

        <div className="p-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onDownloadPdf}
              disabled={isExporting}
              className="flex items-center gap-2 rounded-xl bg-neuro-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-neuro-700 disabled:opacity-50"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {isExporting ? 'Generating...' : 'Download PDF Report'}
            </button>
            <button
              onClick={onDownloadText}
              className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Text Report
            </button>
            <button
              onClick={onReset}
              className="ml-auto flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              New Assessment
            </button>
          </div>
        </div>
      </div>

      {/* MRI & Handwriting Findings */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* MRI Findings */}
        <div className="glass-panel p-6">
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-slateInk">
            <svg className="h-6 w-6 text-neuro-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            MRI Brain Scan Analysis
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Hippocampal Atrophy</span>
              <span className={`font-semibold ${analysis.mriFindings.hippocampalAtrophy ? 'text-red-600' : 'text-mint'}`}>
                {analysis.mriFindings.hippocampalAtrophy ? 'Detected' : 'Not Detected'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Volume Reduction</span>
              <span className="font-semibold text-slate-900">{analysis.mriFindings.hippocampalVolumeReduction.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Ventricular Dilation</span>
              <span className={`font-semibold ${analysis.mriFindings.ventricleDilation ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.mriFindings.ventricleDilation ? 'Present' : 'Absent'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Cortical Thinning</span>
              <span className={`font-semibold ${analysis.mriFindings.corticalThinning ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.mriFindings.corticalThinning ? 'Present' : 'Absent'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">White Matter Lesions</span>
              <span className={`font-semibold ${analysis.mriFindings.whiteMatterLesions ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.mriFindings.whiteMatterLesions ? 'Detected' : 'Not Detected'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-neuro-50 p-3">
              <span className="font-medium text-neuro-700">Analysis Confidence</span>
              <span className="font-semibold text-neuro-900">{(analysis.mriFindings.confidence * 100).toFixed(1)}%</span>
            </div>
          </div>
          <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-600">Clinical Notes</p>
            <p className="mt-1 text-sm text-slate-700">{analysis.mriFindings.notes}</p>
          </div>
        </div>

        {/* Handwriting Findings */}
        <div className="glass-panel p-6">
          <h3 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-slateInk">
            <svg className="h-6 w-6 text-clarity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Handwriting Analysis
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Micrographia</span>
              <span className={`font-semibold ${analysis.handwritingFindings.micrographiaDetected ? 'text-red-600' : 'text-mint'}`}>
                {analysis.handwritingFindings.micrographiaDetected ? 'Detected' : 'Not Detected'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Tremors</span>
              <span className={`font-semibold ${analysis.handwritingFindings.tremorsDetected ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.handwritingFindings.tremorsDetected ? 'Detected' : 'Not Detected'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Spatial Inconsistency</span>
              <span className={`font-semibold ${analysis.handwritingFindings.spatialInconsistency ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.handwritingFindings.spatialInconsistency ? 'Present' : 'Absent'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Pressure Variation</span>
              <span className={`font-semibold ${analysis.handwritingFindings.pressureVariation ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.handwritingFindings.pressureVariation ? 'Present' : 'Absent'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-slate-50 p-3">
              <span className="font-medium text-slate-700">Baseline Drift</span>
              <span className={`font-semibold ${analysis.handwritingFindings.baselineDrift ? 'text-orange-600' : 'text-mint'}`}>
                {analysis.handwritingFindings.baselineDrift ? 'Present' : 'Absent'}
              </span>
            </div>
            <div className="flex justify-between rounded-lg bg-clarity/10 p-3">
              <span className="font-medium text-clarity">Analysis Confidence</span>
              <span className="font-semibold text-clarity">{(analysis.handwritingFindings.confidence * 100).toFixed(1)}%</span>
            </div>
          </div>
          <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-600">Clinical Notes</p>
            <p className="mt-1 text-sm text-slate-700">{analysis.handwritingFindings.notes}</p>
          </div>
        </div>
      </div>

      {/* Recommendations & Risk Factors */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel p-6">
          <h3 className="mb-4 font-display text-xl font-semibold text-slateInk">Recommendations</h3>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, idx) => (
              <li key={idx} className="flex gap-3 text-sm">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-neuro-100 text-xs font-semibold text-neuro-700">
                  {idx + 1}
                </span>
                <span className="text-slate-700">{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel p-6">
          <h3 className="mb-4 font-display text-xl font-semibold text-slateInk">Risk Factors</h3>
          <ul className="space-y-2">
            {analysis.riskFactors.length > 0 ? (
              analysis.riskFactors.map((risk, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{risk}</span>
                </li>
              ))
            ) : (
              <li className="text-sm text-slate-500">No specific risk factors identified from imaging</li>
            )}
          </ul>
        </div>
      </div>

      {/* Quality Flags */}
      {analysis.qualityFlags.length > 0 && (
        <div className="glass-panel border-l-4 border-yellow-400 p-6">
          <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold text-yellow-800">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Quality Assessment Flags
          </h3>
          <ul className="space-y-1">
            {analysis.qualityFlags.map((flag, idx) => (
              <li key={idx} className="text-sm text-yellow-700">⚠ {flag}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Disclaimers */}
      <div className="glass-panel border-l-4 border-slate-400 bg-slate-50/50 p-6">
        <h3 className="mb-3 font-display text-lg font-semibold text-slate-700">Important Disclaimers</h3>
        <ul className="space-y-2">
          {analysis.disclaimers.map((disclaimer, idx) => (
            <li key={idx} className="text-xs text-slate-600">• {disclaimer}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
