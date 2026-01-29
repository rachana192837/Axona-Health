import { Brain, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StructuralObservations } from '@/types/analysis';
import { cn } from '@/lib/utils';

interface StructuralObservationsCardProps {
  observations: StructuralObservations;
}

export function StructuralObservationsCard({ observations }: StructuralObservationsCardProps) {
  const getHerniationRiskStyles = (risk?: string) => {
    switch (risk?.toLowerCase()) {
      case 'elevated':
        return 'bg-destructive text-destructive-foreground';
      case 'moderate':
        return 'bg-warning text-warning-foreground';
      case 'low':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  // Handle both old format (string[]) and new format (object)
  const asymmetryFindings = Array.isArray(observations.asymmetries) 
    ? observations.asymmetries 
    : observations.asymmetries?.findings || [];
  
  const asymmetrySignificance = !Array.isArray(observations.asymmetries) 
    ? observations.asymmetries?.significance 
    : null;

  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <Brain className="w-5 h-5 text-accent" />
          Structural Observations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Asymmetries */}
        {asymmetryFindings.length > 0 && (
          <div>
            <p className="font-medium text-foreground text-sm mb-2">Asymmetries:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              {asymmetryFindings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  {item}
                </li>
              ))}
            </ul>
            {asymmetrySignificance && (
              <p className="text-xs text-muted-foreground mt-2 italic">
                Significance: {asymmetrySignificance}
              </p>
            )}
          </div>
        )}

        {/* Signal Abnormalities (new format) */}
        {observations.signalAbnormalities && (
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground text-sm mb-2">Signal Abnormalities:</p>
            {observations.signalAbnormalities.findings?.length > 0 && (
              <ul className="text-sm text-muted-foreground space-y-1 mb-2">
                {observations.signalAbnormalities.findings.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-accent">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {observations.signalAbnormalities.characteristics?.length > 0 && (
              <div className="mt-2">
                <p className="text-xs font-medium text-foreground mb-1">Characteristics:</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {observations.signalAbnormalities.characteristics.map((item, idx) => (
                    <li key={idx}>→ {item}</li>
                  ))}
                </ul>
              </div>
            )}
            {observations.signalAbnormalities.locationContext && (
              <p className="text-xs text-muted-foreground mt-2">
                <span className="font-medium">Location:</span> {observations.signalAbnormalities.locationContext}
              </p>
            )}
          </div>
        )}

        {/* Legacy: Intensity Variations */}
        {observations.intensityVariations && observations.intensityVariations.length > 0 && (
          <div>
            <p className="font-medium text-foreground text-sm mb-2">Intensity Variations:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              {observations.intensityVariations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Mass Effect */}
        {observations.massEffect && (
          <div className="p-3 rounded-lg border border-warning/30 bg-warning/5">
            <p className="font-medium text-foreground text-sm mb-2 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Mass Effect Assessment
            </p>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <div>
                <span className="font-medium text-foreground">Midline Shift:</span>
                <span className="text-muted-foreground ml-2">{observations.massEffect.midlineShift}</span>
              </div>
              <div>
                <span className="font-medium text-foreground">Ventricular Effect:</span>
                <span className="text-muted-foreground ml-2">{observations.massEffect.ventricularEffect}</span>
              </div>
              <div>
                <span className="font-medium text-foreground">Sulcal Effacement:</span>
                <span className="text-muted-foreground ml-2">{observations.massEffect.sulcalEffacement}</span>
              </div>
            </div>
          </div>
        )}

        {/* Surrounding Changes */}
        {observations.surroundingChanges && (
          <div className="p-3 rounded-lg bg-muted/50">
            <p className="font-medium text-foreground text-sm mb-2">Surrounding Changes:</p>
            <div className="space-y-2 text-xs">
              <div>
                <span className="font-medium text-foreground">Perilesional Edema:</span>
                <span className="text-muted-foreground ml-2">{observations.surroundingChanges.edema}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">Herniation Risk:</span>
                <Badge className={cn('text-xs', getHerniationRiskStyles(observations.surroundingChanges.herniationRisk))}>
                  {observations.surroundingChanges.herniationRisk}
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Legacy: Spatial Features */}
        {observations.spatialFeatures && observations.spatialFeatures.length > 0 && (
          <div>
            <p className="font-medium text-foreground text-sm mb-2">Spatial Features:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              {observations.spatialFeatures.map((item, idx) => (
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
  );
}
