import { Shield, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ConfidenceLevel } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface ConfidenceCardProps {
  confidenceLevel: ConfidenceLevel;
  uncertaintyStatement?: string;
}

export function ConfidenceCard({ confidenceLevel, uncertaintyStatement }: ConfidenceCardProps) {
  const getConfidenceStyles = (level?: string) => {
    switch (level?.toLowerCase()) {
      case 'high':
        return 'bg-success/10 text-success border-success/30';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/30';
      case 'low':
        return 'bg-destructive/10 text-destructive border-destructive/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Shield className="w-5 h-5 text-muted-foreground" />
          Confidence & Limitations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Confidence */}
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground text-sm">Overall Confidence:</span>
          <Badge 
            variant="outline" 
            className={cn('text-xs', getConfidenceStyles(confidenceLevel.overall))}
          >
            {confidenceLevel.overall}
          </Badge>
        </div>

        {/* Detailed Confidence Breakdown */}
        {confidenceLevel.observationConfidence && (
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground text-xs mb-2">Confidence by Category:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Anatomical:</span>
                <Badge 
                  variant="outline" 
                  className={cn('text-[10px]', getConfidenceStyles(confidenceLevel.observationConfidence.anatomicalFindings))}
                >
                  {confidenceLevel.observationConfidence.anatomicalFindings}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Signal:</span>
                <Badge 
                  variant="outline" 
                  className={cn('text-[10px]', getConfidenceStyles(confidenceLevel.observationConfidence.signalInterpretation))}
                >
                  {confidenceLevel.observationConfidence.signalInterpretation}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Workflow:</span>
                <Badge 
                  variant="outline" 
                  className={cn('text-[10px]', getConfidenceStyles(confidenceLevel.observationConfidence.workflowRecommendation))}
                >
                  {confidenceLevel.observationConfidence.workflowRecommendation}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Limitations */}
        <p className="text-sm text-muted-foreground">
          {confidenceLevel.limitations}
        </p>

        {/* Clinical Correlation */}
        {confidenceLevel.clinicalCorrelation && (
          <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-xs text-foreground">{confidenceLevel.clinicalCorrelation}</p>
            </div>
          </div>
        )}

        {/* Uncertainty Statement */}
        {uncertaintyStatement && (
          <div className="p-3 rounded-lg bg-muted border border-border">
            <p className="font-medium text-foreground text-xs mb-1">Uncertainty Acknowledgment:</p>
            <p className="text-xs text-muted-foreground italic">{uncertaintyStatement}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
