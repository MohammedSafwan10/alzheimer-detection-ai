import { useState, useMemo } from 'react';
import { AppHeader } from './components/AppHeader';
import { PatientForm } from './components/PatientForm';
import { ImageUploadCard } from './components/ImageUploadCard';
import { AnalysisStepper } from './components/AnalysisStepper';
import { AnalysisProgress } from './components/AnalysisProgress';
import { AnalysisResults } from './components/AnalysisResults';
import { useAlzheimerAnalysis } from './hooks/useAlzheimerAnalysis';
import type { PatientInfo } from './types/analysis';
import { buildTextReport, buildPdfReport } from './utils/report';

const INITIAL_PATIENT: PatientInfo = {
  name: '',
  age: '',
  gender: '',
  patientId: '',
  referringDoctor: '',
  assessmentDate: new Date().toISOString().slice(0, 16),
  medicalHistory: '',
};

const STEPS = [
  { title: 'Patient', description: 'Demographics' },
  { title: 'MRI Scan', description: 'Brain imaging' },
  { title: 'Handwriting', description: 'Motor assessment' },
  { title: 'Analysis', description: 'AI diagnosis' },
];

function App() {
  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT);
  const [mriFile, setMriFile] = useState<File | null>(null);
  const [handwritingFile, setHandwritingFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const { analyze, analysis, isAnalyzing, error, reset } = useAlzheimerAnalysis();

  const currentStep = useMemo(() => {
    if (analysis || isAnalyzing) return 3;
    if (handwritingFile) return 2;
    if (mriFile) return 1;
    return 0;
  }, [analysis, isAnalyzing, mriFile, handwritingFile]);

  const handlePatientChange = (field: keyof PatientInfo, value: string) => {
    setPatient((prev) => ({ ...prev, [field]: value }));
  };

  const handleAnalyze = async () => {
    if (!mriFile && !handwritingFile) {
      setFormError('Please upload at least one image (MRI scan or handwriting sample) before running the analysis.');
      return;
    }

    if (!patient.name || !patient.age || !patient.gender || !patient.patientId || !patient.referringDoctor) {
      setFormError('Please fill in all required patient information fields.');
      return;
    }

    setFormError(null);

    await analyze({
      patient,
      mriImage: mriFile || undefined,
      handwritingImage: handwritingFile || undefined,
      additionalNotes: notes,
    });
  };

  const handleDownloadText = () => {
    if (!analysis) return;
    const payload = buildTextReport(analysis);
    const blob = new Blob([payload], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const id = analysis.patient.patientId || 'alzheimer-report';
    link.download = `neuroscope-report-${id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPdf = async () => {
    if (!analysis) return;
    setIsExporting(true);
    try {
      const blob = await buildPdfReport(analysis);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      const id = analysis.patient.patientId || 'alzheimer-report';
      link.download = `neuroscope-report-${id}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Failed to generate PDF report', err);
      setFormError('Unable to generate PDF report. Please try downloading the text version.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    reset();
    setPatient(INITIAL_PATIENT);
    setMriFile(null);
    setHandwritingFile(null);
    setNotes('');
    setFormError(null);
    setIsExporting(false);
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 md:py-16">
        <AppHeader />

        <AnalysisStepper steps={STEPS} currentIndex={currentStep} />

        <div className="grid gap-6">
          <PatientForm data={patient} onChange={handlePatientChange} />

          <div className="grid gap-6 lg:grid-cols-2">
            <ImageUploadCard
              title="MRI Brain Scan"
              description="Upload a high-resolution brain MRI scan (axial or sagittal view preferred)"
              file={mriFile}
              onFileChange={setMriFile}
              helper="Recommended: T1-weighted or T2-FLAIR sequences showing hippocampal region"
              step={2}
            />

            <ImageUploadCard
              title="Handwriting Sample"
              description="Upload a clear photo of patient's handwriting (sentence or paragraph)"
              file={handwritingFile}
              onFileChange={setHandwritingFile}
              helper="Best results with handwritten text on plain paper, good lighting, no shadows"
              step={3}
            />
          </div>

          <section className="glass-panel p-6 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-slateInk">Additional Clinical Notes</h2>
                <p className="mt-1 text-sm text-slate-600">
                  Provide any relevant clinical context, family history, cognitive test results, or behavioral observations
                </p>
              </div>
            </div>
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="e.g., Patient reports memory lapses over past 6 months; family history of dementia (mother); MMSE score: 24/30; no history of stroke or head trauma..."
              className="mt-4 w-full rounded-2xl border border-slate-300 bg-white/80 px-4 py-3 text-sm shadow-sm focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
              rows={4}
            />
          </section>

          {(formError || error) && (
            <div className="glass-panel border-l-4 border-red-500 bg-red-50/80 p-4">
              <div className="flex gap-3">
                <svg className="h-5 w-5 flex-shrink-0 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="font-medium text-red-800">Error</p>
                  <p className="text-sm text-red-700">{formError ?? error}</p>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-neuro-600 to-clarity px-8 py-3.5 text-sm font-semibold text-white shadow-neuro transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              {isAnalyzing ? 'Analyzing...' : 'Run AI Analysis'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-2xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slateInk transition hover:bg-white"
            >
              Reset Form
            </button>
          </div>

          <AnalysisProgress isAnalyzing={isAnalyzing} />

          {analysis && (
            <AnalysisResults
              analysis={analysis}
              onDownloadText={handleDownloadText}
              onDownloadPdf={handleDownloadPdf}
              isExporting={isExporting}
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
