import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { AnalysisHistoryItem, AnalysisResult } from '@/types/analysis';
import { useToast } from '@/hooks/use-toast';
import type { Json } from '@/integrations/supabase/types';

export function useAnalysisHistory() {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchHistory = useCallback(async () => {
    if (!user) {
      setHistory([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('analysis_history')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      // Type assertion since we know the structure matches
      setHistory((data || []) as AnalysisHistoryItem[]);
    } catch (error) {
      console.error('Error fetching history:', error);
      toast({
        title: 'Error',
        description: 'Failed to load analysis history',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [user, toast]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const saveAnalysis = async (
    imageName: string,
    analysisResult: AnalysisResult,
    imageUrl?: string
  ) => {
    if (!user) return null;

    try {
      const { data, error } = await supabase
        .from('analysis_history')
        .insert({
          user_id: user.id,
          image_name: imageName,
          image_url: imageUrl || null,
          analysis_result: JSON.parse(JSON.stringify(analysisResult)) as Json,
          priority: analysisResult.workflowGuidance?.priority?.toLowerCase() || 'medium',
        })
        .select()
        .single();

      if (error) throw error;
      
      await fetchHistory();
      return data as AnalysisHistoryItem;
    } catch (error) {
      console.error('Error saving analysis:', error);
      toast({
        title: 'Error',
        description: 'Failed to save analysis to history',
        variant: 'destructive',
      });
      return null;
    }
  };

  const deleteAnalysis = async (id: string) => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('analysis_history')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) throw error;
      
      setHistory(prev => prev.filter(item => item.id !== id));
      toast({
        title: 'Deleted',
        description: 'Analysis removed from history',
      });
      return true;
    } catch (error) {
      console.error('Error deleting analysis:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete analysis',
        variant: 'destructive',
      });
      return false;
    }
  };

  const clearHistory = async () => {
    if (!user) return false;

    try {
      const { error } = await supabase
        .from('analysis_history')
        .delete()
        .eq('user_id', user.id);

      if (error) throw error;
      
      setHistory([]);
      toast({
        title: 'Cleared',
        description: 'All analysis history has been cleared',
      });
      return true;
    } catch (error) {
      console.error('Error clearing history:', error);
      toast({
        title: 'Error',
        description: 'Failed to clear history',
        variant: 'destructive',
      });
      return false;
    }
  };

  return {
    history,
    loading,
    saveAnalysis,
    deleteAnalysis,
    clearHistory,
    refreshHistory: fetchHistory,
  };
}
