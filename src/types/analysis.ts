export interface SequenceAssessment {
  likelySequence: string;
  contrastStatus: string;
  sequenceConfidence: 'High' | 'Medium' | 'Low';
  sequenceLimitations: string;
}

export interface QualityAssessment {
  scanClarity: string;
  contrastConsistency: string;
  limitations?: string[]; // deprecated, kept for backwards compatibility
  technicalLimitations?: string[];
  artifactsPresent?: string[];
}

export interface SignalAbnormalities {
  findings: string[];
  characteristics: string[];
  locationContext: string;
}

export interface MassEffect {
  midlineShift: string;
  ventricularEffect: string;
  sulcalEffacement: string;
}

export interface SurroundingChanges {
  edema: string;
  herniationRisk: 'Low' | 'Moderate' | 'Elevated';
}

export interface StructuralObservations {
  asymmetries?: string[] | { findings: string[]; significance: string };
  intensityVariations?: string[]; // deprecated
  spatialFeatures?: string[]; // deprecated
  signalAbnormalities?: SignalAbnormalities;
  massEffect?: MassEffect;
  surroundingChanges?: SurroundingChanges;
}

export interface WorkflowGuidance {
  priority: 'Low' | 'Medium' | 'High';
  rationale: string;
  recommendations: string[];
  additionalImagingConsiderations?: string[];
}

export interface ObservationConfidence {
  anatomicalFindings: 'High' | 'Medium' | 'Low';
  signalInterpretation: 'High' | 'Medium' | 'Low';
  workflowRecommendation: 'High' | 'Medium' | 'Low';
}

export interface ConfidenceLevel {
  overall: 'High' | 'Medium' | 'Low';
  limitations: string;
  observationConfidence?: ObservationConfidence;
  clinicalCorrelation?: string;
}

export interface AnalysisResult {
  imageType?: string;
  sequenceAssessment?: SequenceAssessment;
  qualityAssessment?: QualityAssessment;
  structuralObservations?: StructuralObservations;
  workflowGuidance?: WorkflowGuidance;
  educationalInsights?: string[];
  confidenceLevel?: ConfidenceLevel;
  uncertaintyStatement?: string;
  error?: string;
}

export interface AnalysisHistoryItem {
  id: string;
  user_id: string;
  image_name: string;
  image_url: string | null;
  analysis_result: AnalysisResult;
  priority: string;
  created_at: string;
}
