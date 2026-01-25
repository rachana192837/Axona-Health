export interface QualityAssessment {
  scanClarity: string;
  contrastConsistency: string;
  limitations: string[];
}

export interface StructuralObservations {
  asymmetries: string[];
  intensityVariations: string[];
  spatialFeatures: string[];
}

export interface WorkflowGuidance {
  priority: 'Low' | 'Medium' | 'High';
  rationale: string;
  recommendations: string[];
}

export interface ConfidenceLevel {
  overall: 'High' | 'Medium' | 'Low';
  limitations: string;
}

export interface AnalysisResult {
  imageType?: string;
  qualityAssessment?: QualityAssessment;
  structuralObservations?: StructuralObservations;
  workflowGuidance?: WorkflowGuidance;
  educationalInsights?: string[];
  confidenceLevel?: ConfidenceLevel;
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
