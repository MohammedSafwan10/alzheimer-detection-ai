import { useState, useCallback } from 'react';
import type { AnalysisRequestPayload, AlzheimerAnalysis, PatientInfo } from '../types/analysis';
import { fileToBase64, detectMimeType } from '../utils/file';
import { buildSystemPrompt } from '../config/systemPrompt';

const GEMINI_MODEL = 'gemini-2.5-flash';
const ANALYSIS_ENDPOINT = '/api/analyze';

async function callGemini(
  formattedPrompt: string,
  images: Array<{ inline_data: { data: string; mime_type: string } }>
): Promise<AlzheimerAnalysis> {
  const payload = {
    contents: [
      {
        role: "user",
        parts: [
          { text: formattedPrompt },
          ...images.map(img => ({
            inline_data: {
              mime_type: img.inline_data.mime_type,
              data: img.inline_data.data
            }
          })),
        ],
      },
    ],
    generationConfig: {
      temperature: 0.1,
      topP: 0.9,
      topK: 40,
      response_mime_type: 'application/json',
    },
  };

  // Debug log to see what we're sending
  console.log('Sending payload to API:', JSON.stringify(payload, null, 2));

  const response = await fetch(ANALYSIS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GEMINI_MODEL,
      payload,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error?.message || `Analysis request failed: ${response.statusText}`);
  }

  const result = await response.json();
  const candidate = result.candidates?.[0]?.content?.parts?.[0]?.text;
  
  if (typeof candidate !== 'string') {
    throw new Error('AI returned no content. Please try again.');
  }

  const trimmed = candidate.trim();
  if (!trimmed) {
    throw new Error('AI returned empty response');
  }

  try {
    return JSON.parse(trimmed) as AlzheimerAnalysis;
  } catch {
    console.error('Failed to parse AI response:', trimmed);
    throw new Error('AI returned invalid data format. Please try again.');
  }
}

const PATIENT_FIELDS: Array<keyof PatientInfo> = [
  'name',
  'age',
  'gender',
  'patientId',
  'referringDoctor',
  'assessmentDate',
  'medicalHistory',
];

function mergePatientInfo(result: AlzheimerAnalysis, input: PatientInfo): AlzheimerAnalysis {
  const merged: PatientInfo = { ...input };

  for (const field of PATIENT_FIELDS) {
    const value = result.patient?.[field];
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed.length > 0) {
        merged[field] = trimmed;
      }
    }
  }

  return {
    ...result,
    patient: merged,
  };
}

export function useAlzheimerAnalysis() {
  const [isAnalyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AlzheimerAnalysis | null>(null);

  const analyze = useCallback(async (payload: AnalysisRequestPayload) => {
    setAnalyzing(true);
    setError(null);

    try {
      if (!payload.mriImage && !payload.handwritingImage) {
        throw new Error('Please upload at least one image (MRI or handwriting) for analysis.');
      }

      const prompt = buildSystemPrompt(payload);
      const inlineImages: Array<{ inline_data: { data: string; mime_type: string } }> = [];

      if (payload.mriImage && payload.mriImage instanceof File) {
        const base64Data = await fileToBase64(payload.mriImage);
        console.log('MRI base64 length:', base64Data.length);
        console.log('MRI file size:', payload.mriImage.size, 'bytes');
        
        // Validate base64 data
        if (!base64Data || base64Data.length === 0) {
          throw new Error('Failed to process MRI image - invalid base64 data');
        }
        
        inlineImages.push({
          inline_data: {
            data: base64Data,
            mime_type: detectMimeType(payload.mriImage),
          },
        });
      }

      if (payload.handwritingImage && payload.handwritingImage instanceof File) {
        const base64Data = await fileToBase64(payload.handwritingImage);
        console.log('Handwriting base64 length:', base64Data.length);
        console.log('Handwriting file size:', payload.handwritingImage.size, 'bytes');
        
        // Validate base64 data
        if (!base64Data || base64Data.length === 0) {
          throw new Error('Failed to process handwriting image - invalid base64 data');
        }
        
        inlineImages.push({
          inline_data: {
            data: base64Data,
            mime_type: detectMimeType(payload.handwritingImage),
          },
        });
      }

      const result = await callGemini(prompt, inlineImages);
      const normalized = mergePatientInfo(result, payload.patient);
      setAnalysis(normalized);
      return normalized;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(message);
      throw err;
    } finally {
      setAnalyzing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setAnalysis(null);
    setError(null);
    setAnalyzing(false);
  }, []);

  return {
    isAnalyzing,
    error,
    analysis,
    analyze,
    reset,
  };
}
