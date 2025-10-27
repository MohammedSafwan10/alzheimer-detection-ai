import type { AlzheimerAnalysis } from '../types/analysis';

export function buildTextReport(analysis: AlzheimerAnalysis): string {
  const header = `NeuroScope AI - Alzheimer's Disease Assessment Report\nGenerated: ${new Date().toLocaleString()}`;

  const patient = `\nPATIENT INFORMATION\n${'='.repeat(50)}\nName: ${analysis.patient.name || 'N/A'}\nAge: ${analysis.patient.age || 'N/A'}\nGender: ${analysis.patient.gender || 'N/A'}\nPatient ID: ${analysis.patient.patientId || 'N/A'}\nReferring Doctor: ${analysis.patient.referringDoctor || 'N/A'}\nAssessment Date: ${analysis.patient.assessmentDate}${analysis.patient.medicalHistory ? `\nMedical History: ${analysis.patient.medicalHistory}` : ''}`;

  const diagnosis = `\nDIAGNOSIS\n${'='.repeat(50)}\nSeverity: ${analysis.diagnosis}\nOverall Confidence: ${(analysis.overallConfidence * 100).toFixed(1)}%\n\nClinical Summary:\n${analysis.summaryText}`;

  const mriFindings = `\nMRI BRAIN SCAN ANALYSIS\n${'='.repeat(50)}\nHippocampal Atrophy: ${analysis.mriFindings.hippocampalAtrophy ? 'Detected' : 'Not Detected'}\nVolume Reduction: ${analysis.mriFindings.hippocampalVolumeReduction.toFixed(1)}%\nVentricular Dilation: ${analysis.mriFindings.ventricleDilation ? 'Present' : 'Absent'}\nCortical Thinning: ${analysis.mriFindings.corticalThinning ? 'Present' : 'Absent'}\nWhite Matter Lesions: ${analysis.mriFindings.whiteMatterLesions ? 'Detected' : 'Not Detected'}\nTemporal Lobe Atrophy: ${analysis.mriFindings.temporalLobeAtrophy ? 'Present' : 'Absent'}\nParietal Lobe Changes: ${analysis.mriFindings.parietalLobeChanges ? 'Present' : 'Absent'}\nConfidence: ${(analysis.mriFindings.confidence * 100).toFixed(1)}%\n\nNotes: ${analysis.mriFindings.notes}${analysis.mriFindings.highlightedRegions?.length ? `\nHighlighted Regions: ${analysis.mriFindings.highlightedRegions.join(', ')}` : ''}`;

  const handwritingFindings = `\nHANDWRITING ANALYSIS\n${'='.repeat(50)}\nMicrographia (Letter Shrinkage): ${analysis.handwritingFindings.micrographiaDetected ? 'Detected' : 'Not Detected'}\nTremors: ${analysis.handwritingFindings.tremorsDetected ? 'Detected' : 'Not Detected'}\nSpatial Inconsistency: ${analysis.handwritingFindings.spatialInconsistency ? 'Present' : 'Absent'}\nPressure Variation: ${analysis.handwritingFindings.pressureVariation ? 'Present' : 'Absent'}\nLetter Size Variability: ${analysis.handwritingFindings.letterSizeVariability ? 'Present' : 'Absent'}\nBaseline Drift: ${analysis.handwritingFindings.baselineDrift ? 'Present' : 'Absent'}\nSpacing Irregularities: ${analysis.handwritingFindings.spacingIrregularities ? 'Present' : 'Absent'}\nConfidence: ${(analysis.handwritingFindings.confidence * 100).toFixed(1)}%\n\nNotes: ${analysis.handwritingFindings.notes}`;

  const recommendations = `\nRECOMMENDATIONS\n${'='.repeat(50)}\n${analysis.recommendations.map((rec, idx) => `${idx + 1}. ${rec}`).join('\n')}`;

  const riskFactors = `\nIDENTIFIED RISK FACTORS\n${'='.repeat(50)}\n${analysis.riskFactors.length > 0 ? analysis.riskFactors.map((risk, idx) => `${idx + 1}. ${risk}`).join('\n') : 'None specifically identified from imaging'}`;

  const qualityFlags = `\nQUALITY ASSESSMENT\n${'='.repeat(50)}\n${analysis.qualityFlags.length > 0 ? analysis.qualityFlags.map((flag) => `⚠ ${flag}`).join('\n') : '✓ No quality issues detected'}`;

  const disclaimers = `\nDISCLAIMERS & LIMITATIONS\n${'='.repeat(50)}\n${analysis.disclaimers.map((disclaimer) => `• ${disclaimer}`).join('\n')}`;

  return [
    header,
    patient,
    diagnosis,
    mriFindings,
    handwritingFindings,
    recommendations,
    riskFactors,
    qualityFlags,
    disclaimers,
  ].join('\n\n');
}

export async function buildPdfReport(analysis: AlzheimerAnalysis): Promise<Blob> {
  const jsPDFModule = await import('jspdf');
  const jsPDF = jsPDFModule.default;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });

  const marginX = 56;
  const marginY = 60;
  const lineHeight = 18;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  let cursorY = marginY;

  const addTitle = (title: string, y: number, fontSize = 16): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    doc.setTextColor('#0f172a');
    doc.text(title, marginX, y);
    return y + lineHeight * 1.5;
  };

  const addSectionHeader = (text: string, y: number): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor('#0369a1');
    doc.text(text, marginX, y);
    return y + lineHeight;
  };

  const addParagraph = (text: string, y: number, options: { bold?: boolean; fontSize?: number; color?: string } = {}): number => {
    doc.setFont('helvetica', options.bold ? 'bold' : 'normal');
    doc.setFontSize(options.fontSize || 10);
    doc.setTextColor(options.color || '#0f172a');
    const width = pageWidth - marginX * 2;
    const lines = doc.splitTextToSize(text, width);
    doc.text(lines, marginX, y);
    return y + lines.length * lineHeight;
  };

  const checkPageBreak = (y: number, requiredSpace = 60): number => {
    if (y + requiredSpace > pageHeight - marginY) {
      doc.addPage();
      return marginY;
    }
    return y;
  };

  const addKeyValue = (key: string, value: string, y: number): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor('#475569');
    doc.text(`${key}:`, marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#0f172a');
    doc.text(value, marginX + 150, y);
    return y + lineHeight;
  };

  // Header
  cursorY = addTitle('NeuroScope AI', cursorY, 20);
  cursorY = addParagraph('Alzheimer\'s Disease Assessment Report', cursorY, { fontSize: 12, color: '#64748b' });
  cursorY = addParagraph(`Generated: ${new Date().toLocaleString()}`, cursorY, { fontSize: 9, color: '#94a3b8' });
  cursorY += lineHeight;

  // Patient Info
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('PATIENT INFORMATION', cursorY);
  cursorY = addKeyValue('Name', analysis.patient.name || 'N/A', cursorY);
  cursorY = addKeyValue('Age', analysis.patient.age || 'N/A', cursorY);
  cursorY = addKeyValue('Gender', analysis.patient.gender || 'N/A', cursorY);
  cursorY = addKeyValue('Patient ID', analysis.patient.patientId || 'N/A', cursorY);
  cursorY = addKeyValue('Referring Doctor', analysis.patient.referringDoctor || 'N/A', cursorY);
  cursorY = addKeyValue('Assessment Date', analysis.patient.assessmentDate, cursorY);
  cursorY += lineHeight / 2;

  // Diagnosis Box
  cursorY = checkPageBreak(cursorY, 80);
  doc.setFillColor(240, 249, 255);
  doc.roundedRect(marginX, cursorY - 10, pageWidth - marginX * 2, 50, 8, 8, 'F');
  cursorY = addParagraph(`DIAGNOSIS: ${analysis.diagnosis}`, cursorY, { bold: true, fontSize: 14, color: '#0369a1' });
  cursorY = addParagraph(`Confidence: ${(analysis.overallConfidence * 100).toFixed(1)}%`, cursorY, { fontSize: 11, color: '#64748b' });
  cursorY += lineHeight;

  // Clinical Summary
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('CLINICAL SUMMARY', cursorY);
  cursorY = addParagraph(analysis.summaryText, cursorY);
  cursorY += lineHeight / 2;

  // MRI Findings
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('MRI BRAIN SCAN ANALYSIS', cursorY);
  cursorY = addKeyValue('Hippocampal Atrophy', analysis.mriFindings.hippocampalAtrophy ? 'Detected' : 'Not Detected', cursorY);
  cursorY = addKeyValue('Volume Reduction', `${analysis.mriFindings.hippocampalVolumeReduction.toFixed(1)}%`, cursorY);
  cursorY = addKeyValue('Ventricular Dilation', analysis.mriFindings.ventricleDilation ? 'Present' : 'Absent', cursorY);
  cursorY = addKeyValue('Cortical Thinning', analysis.mriFindings.corticalThinning ? 'Present' : 'Absent', cursorY);
  cursorY = addKeyValue('White Matter Lesions', analysis.mriFindings.whiteMatterLesions ? 'Detected' : 'Not Detected', cursorY);
  cursorY = addKeyValue('Confidence', `${(analysis.mriFindings.confidence * 100).toFixed(1)}%`, cursorY);
  cursorY = addParagraph(`Notes: ${analysis.mriFindings.notes}`, cursorY, { fontSize: 9 });
  cursorY += lineHeight / 2;

  // Handwriting Findings
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('HANDWRITING ANALYSIS', cursorY);
  cursorY = addKeyValue('Micrographia', analysis.handwritingFindings.micrographiaDetected ? 'Detected' : 'Not Detected', cursorY);
  cursorY = addKeyValue('Tremors', analysis.handwritingFindings.tremorsDetected ? 'Detected' : 'Not Detected', cursorY);
  cursorY = addKeyValue('Spatial Issues', analysis.handwritingFindings.spatialInconsistency ? 'Present' : 'Absent', cursorY);
  cursorY = addKeyValue('Baseline Drift', analysis.handwritingFindings.baselineDrift ? 'Present' : 'Absent', cursorY);
  cursorY = addKeyValue('Confidence', `${(analysis.handwritingFindings.confidence * 100).toFixed(1)}%`, cursorY);
  cursorY = addParagraph(`Notes: ${analysis.handwritingFindings.notes}`, cursorY, { fontSize: 9 });
  cursorY += lineHeight / 2;

  // Recommendations
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('RECOMMENDATIONS', cursorY);
  analysis.recommendations.forEach((rec, idx) => {
    cursorY = checkPageBreak(cursorY);
    cursorY = addParagraph(`${idx + 1}. ${rec}`, cursorY, { fontSize: 10 });
  });
  cursorY += lineHeight / 2;

  // Risk Factors
  if (analysis.riskFactors.length > 0) {
    cursorY = checkPageBreak(cursorY);
    cursorY = addSectionHeader('IDENTIFIED RISK FACTORS', cursorY);
    analysis.riskFactors.forEach((risk, idx) => {
      cursorY = checkPageBreak(cursorY);
      cursorY = addParagraph(`${idx + 1}. ${risk}`, cursorY, { fontSize: 10 });
    });
    cursorY += lineHeight / 2;
  }

  // Quality Flags
  if (analysis.qualityFlags.length > 0) {
    cursorY = checkPageBreak(cursorY);
    cursorY = addSectionHeader('QUALITY ASSESSMENT', cursorY);
    analysis.qualityFlags.forEach((flag) => {
      cursorY = checkPageBreak(cursorY);
      cursorY = addParagraph(`⚠ ${flag}`, cursorY, { fontSize: 10, color: '#f59e0b' });
    });
    cursorY += lineHeight / 2;
  }

  // Disclaimers
  cursorY = checkPageBreak(cursorY);
  cursorY = addSectionHeader('DISCLAIMERS & LIMITATIONS', cursorY);
  analysis.disclaimers.forEach((disclaimer) => {
    cursorY = checkPageBreak(cursorY);
    cursorY = addParagraph(`• ${disclaimer}`, cursorY, { fontSize: 9, color: '#64748b' });
  });

  const blob = doc.output('blob');
  return blob;
}
