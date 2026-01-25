import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAnalysisHistory } from '@/hooks/useAnalysisHistory';
import { Header } from '@/components/Header';
import { DisclaimerBanner } from '@/components/DisclaimerBanner';
import { ImageUploader } from '@/components/ImageUploader';
import { AnalysisResults } from '@/components/AnalysisResults';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { AnalysisResult } from '@/types/analysis';
import { supabase } from '@/integrations/supabase/client';
import { 
  Brain, 
  Clock, 
  FileText, 
  TrendingUp, 
  History,
  Loader2,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  const { saveAnalysis, history } = useAnalysisHistory();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  const handleImageSelect = (file: File, preview: string) => {
    setImageFile(file);
    setImagePreview(preview);
    setAnalysis(null);
  };

  const handleClearImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setAnalysis(null);
  };

  const analyzeMRI = async () => {
    if (!imageFile || !user) return;
    
    setAnalyzing(true);
    
    try {
      // Convert image to base64
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          resolve(result.split(',')[1]); // Remove data URL prefix
        };
        reader.onerror = reject;
        reader.readAsDataURL(imageFile);
      });

      // Call the edge function
      const { data, error } = await supabase.functions.invoke('analyze-mri', {
        body: {
          imageBase64: base64Data,
          imageType: imageFile.type,
        },
      });

      if (error) {
        throw new Error(error.message || 'Analysis failed');
      }

      if (data.error) {
        setAnalysis({ error: data.error });
        toast({
          title: 'Analysis Issue',
          description: data.error,
          variant: 'destructive',
        });
        return;
      }

      const result = data as AnalysisResult;
      setAnalysis(result);

      // Save to history
      await saveAnalysis(imageFile.name, result, imagePreview || undefined);

      toast({
        title: 'Analysis Complete',
        description: `Workflow priority: ${result.workflowGuidance?.priority || 'N/A'}`,
      });

    } catch (error) {
      console.error('Analysis error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Analysis failed. Please try again.';
      setAnalysis({ error: errorMessage });
      toast({
        title: 'Analysis Failed',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setAnalyzing(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      <DisclaimerBanner />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">{history.length}</p>
              <p className="text-xs text-muted-foreground">Total Scans</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-xl bg-priority-high/10 flex items-center justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-priority-high" />
              </div>
              <p className="text-2xl font-bold text-foreground">
                {history.filter(h => h.priority === 'high').length}
              </p>
              <p className="text-xs text-muted-foreground">High Priority</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-xl bg-success/10 flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-success" />
              </div>
              <p className="text-2xl font-bold text-foreground">Real-time</p>
              <p className="text-xs text-muted-foreground">AI Analysis</p>
            </CardContent>
          </Card>
          
          <Card className="glass-card cursor-pointer hover:ring-2 hover:ring-accent/20 transition-all"
                onClick={() => navigate('/history')}>
            <CardContent className="p-4 text-center">
              <div className="w-10 h-10 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-2">
                <History className="w-5 h-5 text-accent" />
              </div>
              <p className="text-2xl font-bold text-foreground">View</p>
              <p className="text-xs text-muted-foreground">History →</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Upload */}
          <div className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Upload Brain MRI Scan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ImageUploader
                  onImageSelect={handleImageSelect}
                  imagePreview={imagePreview}
                  onClear={handleClearImage}
                  disabled={analyzing}
                />
                
                {imagePreview && (
                  <Button
                    onClick={analyzeMRI}
                    disabled={analyzing}
                    className="w-full gradient-primary text-primary-foreground h-12 text-base"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing Scan...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Analyze Scan
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Quick Info */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <Brain className="w-6 h-6 text-primary mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Brain MRI Only</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <Clock className="w-6 h-6 text-success mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Fast Results</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-4 text-center">
                  <FileText className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Detailed Reports</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Results */}
          <div>
            <AnalysisResults analysis={analysis} isLoading={analyzing} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-border bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 NeuroScan AI - Educational & Workflow Support System</p>
            <div className="flex gap-6">
              <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-foreground cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
