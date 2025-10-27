import type { PatientInfo } from '../types/analysis';

interface PatientFormProps {
  data: PatientInfo;
  onChange: (field: keyof PatientInfo, value: string) => void;
}

export function PatientForm({ data, onChange }: PatientFormProps) {
  return (
    <section className="glass-panel animate-fade-in p-6 lg:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slateInk">Patient Information</h2>
          <p className="mt-1 text-sm text-slate-600">Enter demographics and clinical details for assessment</p>
        </div>
        <span className="rounded-full bg-neuro-100 px-3 py-1 text-xs font-medium text-neuro-700">Step 1</span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          />
        </div>

        <div>
          <label htmlFor="age" className="mb-1.5 block text-sm font-medium text-slate-700">
            Age *
          </label>
          <input
            id="age"
            type="text"
            value={data.age}
            onChange={(e) => onChange('age', e.target.value)}
            placeholder="65"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          />
        </div>

        <div>
          <label htmlFor="gender" className="mb-1.5 block text-sm font-medium text-slate-700">
            Gender *
          </label>
          <select
            id="gender"
            value={data.gender}
            onChange={(e) => onChange('gender', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="patientId" className="mb-1.5 block text-sm font-medium text-slate-700">
            Patient ID *
          </label>
          <input
            id="patientId"
            type="text"
            value={data.patientId}
            onChange={(e) => onChange('patientId', e.target.value)}
            placeholder="PT-2025-001"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          />
        </div>

        <div>
          <label htmlFor="referringDoctor" className="mb-1.5 block text-sm font-medium text-slate-700">
            Referring Doctor *
          </label>
          <input
            id="referringDoctor"
            type="text"
            value={data.referringDoctor}
            onChange={(e) => onChange('referringDoctor', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          />
        </div>

        <div>
          <label htmlFor="assessmentDate" className="mb-1.5 block text-sm font-medium text-slate-700">
            Assessment Date *
          </label>
          <input
            id="assessmentDate"
            type="datetime-local"
            value={data.assessmentDate}
            onChange={(e) => onChange('assessmentDate', e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            required
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <label htmlFor="medicalHistory" className="mb-1.5 block text-sm font-medium text-slate-700">
            Medical History (Optional)
          </label>
          <textarea
            id="medicalHistory"
            value={data.medicalHistory || ''}
            onChange={(e) => onChange('medicalHistory', e.target.value)}
            placeholder="Family history of dementia, cardiovascular conditions, previous cognitive assessments..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition focus:border-neuro-400 focus:outline-none focus:ring-2 focus:ring-neuro-200"
            rows={3}
          />
        </div>
      </div>
    </section>
  );
}
