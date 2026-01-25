import { AlertCircle } from 'lucide-react';

export function DisclaimerBanner() {
  return (
    <div className="bg-accent/10 border-b border-accent/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">
            <strong>Important:</strong> This platform provides workflow and educational support only 
            and does not replace professional medical evaluation or diagnosis. All outputs are for 
            operational guidance and learning purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
