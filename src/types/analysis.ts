export type SeverityLevel = 
  | 'No Alzheimer\'s' 
  | 'Very Mild' 
  | 'Mild' 
  | 'Moderate' 
  | 'Severe';

export interface MRIFindings {
  hippocampalAtrophy: boolean;
  hippocampalVolumeReduction: number; // percentage
  ventricleDilation: boolean;
  corticalThinning: boolean;
  whiteMatterLesions: boolean;
  temporalLobeAtrophy: boolean;
  parietalLobeChanges: boolean;
  confidence: number;
  notes: string;
  highlightedRegions?: string[];
}

export interface HandwritingFindings {
  micrographiaDetected: boolean;
  tremorsDetected: boolean;
  spatialInconsistency: boolean;
  pressureVariation: boolean;
  letterSizeVariability: boolean;
  baselineDrift: boolean;
  spacingIrregularities: boolean;
  confidence: number;
  notes: string;
}

export interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  patientId: string;
  referringDoctor: string;
  assessmentDate: string;
  medicalHistory?: string;
}

export interface AlzheimerAnalysis {
  patient: PatientInfo;
  durationMs: number;
  diagnosis: SeverityLevel;
  overallConfidence: number;
  mriFindings: MRIFindings;
  handwritingFindings: HandwritingFindings;
  summaryText: string;
  recommendations: string[];
  riskFactors: string[];
  qualityFlags: string[];
  disclaimers: string[];
}

export interface AnalysisRequestPayload {
  patient: PatientInfo;
  mriImage?: File | string;
  handwritingImage?: File | string;
  additionalNotes?: string;
}
