import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useAnalysisHistory } from '@/hooks/useAnalysisHistory';
import { Header } from '@/components/Header';
import { HistoryList } from '@/components/HistoryList';
import { Button } from '@/components/ui/button';
import { ArrowLeft, History as HistoryIcon, Loader2 } from 'lucide-react';

export default function History() {
  const { user, loading: authLoading } = useAuth();
  const { history, loading, deleteAnalysis, clearHistory } = useAnalysisHistory();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <HistoryIcon className="w-6 h-6 text-accent" />
                Analysis History
              </h1>
              <p className="text-sm text-muted-foreground">
                View and manage your past MRI analyses
              </p>
            </div>
          </div>
        </div>

        {/* History List */}
        <HistoryList
          items={history}
          onDelete={deleteAnalysis}
          onClearAll={clearHistory}
        />
      </main>
    </div>
  );
}
