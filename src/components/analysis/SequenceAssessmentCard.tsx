import { Microscope } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SequenceAssessment } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface SequenceAssessmentCardProps {
  sequenceAssessment: SequenceAssessment;
}

export function SequenceAssessmentCard({ sequenceAssessment }: SequenceAssessmentCardProps) {
  const getConfidenceStyles = (confidence: string) => {
    switch (confidence?.toLowerCase()) {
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
          <Microscope className="w-5 h-5 text-accent" />
          Sequence Assessment
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-muted/50">
            <span className="font-medium text-foreground block mb-1">Likely Sequence</span>
            <span className="text-muted-foreground">
              {sequenceAssessment.likelySequence}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-muted/50">
            <span className="font-medium text-foreground block mb-1">Contrast Status</span>
            <span className="text-muted-foreground">
              {sequenceAssessment.contrastStatus}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Sequence Confidence:</span>
          <Badge 
            variant="outline" 
            className={cn('text-xs', getConfidenceStyles(sequenceAssessment.sequenceConfidence))}
          >
            {sequenceAssessment.sequenceConfidence}
          </Badge>
        </div>

        {sequenceAssessment.sequenceLimitations && (
          <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
            <p className="font-medium text-warning text-xs mb-1">Sequence Limitations:</p>
            <p className="text-xs text-foreground">{sequenceAssessment.sequenceLimitations}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
