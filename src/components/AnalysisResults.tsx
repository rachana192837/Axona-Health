import { 
  CheckCircle, 
  Brain, 
  AlertCircle, 
  BookOpen, 
  TrendingUp,
  FileText,
  Stethoscope
} from 'lucide-react';
import { AnalysisResult } from '@/types/analysis';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SequenceAssessmentCard } from '@/components/analysis/SequenceAssessmentCard';
import { StructuralObservationsCard } from '@/components/analysis/StructuralObservationsCard';
import { ConfidenceCard } from '@/components/analysis/ConfidenceCard';

interface AnalysisResultsProps {
  analysis: AnalysisResult | null;
  isLoading?: boolean;
}

export function AnalysisResults({ analysis, isLoading }: AnalysisResultsProps) {
  if (isLoading) {
    return (
      <Card className="glass-card animate-pulse">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/20 flex items-center justify-center mb-4">
            <Brain className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Analyzing Scan...
          </h3>
          <p className="text-muted-foreground text-sm">
            AI is processing your MRI image
          </p>
          <div className="mt-6 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-accent animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card className="glass-card">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-muted flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No Analysis Yet
          </h3>
          <p className="text-muted-foreground text-sm">
            Upload a brain MRI scan to begin workflow analysis
          </p>
        </CardContent>
      </Card>
    );
  }

  if (analysis.error) {
    return (
      <Card className="border-destructive/50 bg-destructive/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">Analysis Error</h3>
              <p className="text-muted-foreground text-sm">{analysis.error}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getPriorityStyles = (priority?: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return {
          badge: 'bg-priority-high text-white',
          card: 'border-priority-high/30 bg-priority-high-bg',
          text: 'text-priority-high',
        };
      case 'medium':
        return {
          badge: 'bg-priority-medium text-white',
          card: 'border-priority-medium/30 bg-priority-medium-bg',
          text: 'text-priority-medium',
        };
      case 'low':
        return {
          badge: 'bg-priority-low text-white',
          card: 'border-priority-low/30 bg-priority-low-bg',
          text: 'text-priority-low',
        };
      default:
        return {
          badge: 'bg-muted text-muted-foreground',
          card: 'border-border bg-muted/30',
          text: 'text-muted-foreground',
        };
    }
  };

  const priorityStyles = getPriorityStyles(analysis.workflowGuidance?.priority);

  // Get all limitations from both old and new format
  const qualityLimitations = [
    ...(analysis.qualityAssessment?.limitations || []),
    ...(analysis.qualityAssessment?.technicalLimitations || []),
  ];

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Disclaimer */}
      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              <strong>Disclaimer:</strong> This analysis is for workflow and educational support only 
              and does not constitute medical diagnosis or advice. All findings require correlation 
              with clinical presentation and review by qualified radiologists.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Priority Card */}
      <Card className={cn('border-2', priorityStyles.card)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className={cn('w-5 h-5', priorityStyles.text)} />
              <h3 className="text-lg font-bold text-foreground">Workflow Priority</h3>
            </div>
            <Badge className={cn('px-4 py-1 text-sm font-semibold', priorityStyles.badge)}>
              {analysis.workflowGuidance?.priority || 'N/A'}
            </Badge>
          </div>
          <p className={cn('text-sm', priorityStyles.text)}>
            {analysis.workflowGuidance?.rationale}
          </p>
        </CardContent>
      </Card>

      {/* Sequence Assessment (New) */}
      {analysis.sequenceAssessment && (
        <SequenceAssessmentCard sequenceAssessment={analysis.sequenceAssessment} />
      )}

      {/* Quality Assessment */}
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-success" />
            Image Quality Assessment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-foreground block mb-1">Scan Clarity</span>
              <span className="text-muted-foreground">
                {analysis.qualityAssessment?.scanClarity}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-muted/50">
              <span className="font-medium text-foreground block mb-1">Contrast/Signal</span>
              <span className="text-muted-foreground">
                {analysis.qualityAssessment?.contrastConsistency}
              </span>
            </div>
          </div>
          
          {qualityLimitations.length > 0 && (
            <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
              <p className="font-medium text-warning text-xs mb-2">Technical Limitations:</p>
              <ul className="text-xs text-foreground space-y-1">
                {qualityLimitations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-warning">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {analysis.qualityAssessment?.artifactsPresent && 
           analysis.qualityAssessment.artifactsPresent.length > 0 && (
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="font-medium text-foreground text-xs mb-2">Artifacts Detected:</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                {analysis.qualityAssessment.artifactsPresent.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Structural Observations */}
      {analysis.structuralObservations && (
        <StructuralObservationsCard observations={analysis.structuralObservations} />
      )}

      {/* Workflow Recommendations */}
      {analysis.workflowGuidance?.recommendations && 
       analysis.workflowGuidance.recommendations.length > 0 && (
        <Card className="border-primary/30 bg-primary/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-primary">
              Workflow Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2">
              {analysis.workflowGuidance.recommendations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm">
                  <span className="text-primary font-bold">→</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            {analysis.workflowGuidance.additionalImagingConsiderations && 
             analysis.workflowGuidance.additionalImagingConsiderations.length > 0 && (
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="font-medium text-foreground text-xs mb-2 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4" />
                  Additional Imaging Considerations:
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {analysis.workflowGuidance.additionalImagingConsiderations.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Educational Insights */}
      {analysis.educationalInsights && analysis.educationalInsights.length > 0 && (
        <Card className="border-accent/30 bg-accent/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent" />
              Educational Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {analysis.educationalInsights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm">
                  <span className="text-accent">📚</span>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Confidence Level */}
      {analysis.confidenceLevel && (
        <ConfidenceCard 
          confidenceLevel={analysis.confidenceLevel}
          uncertaintyStatement={analysis.uncertaintyStatement}
        />
      )}
    </div>
  );
}
