import { useState } from 'react';
import { format } from 'date-fns';
import { Trash2, ChevronDown, ChevronUp, Clock, AlertTriangle } from 'lucide-react';
import { AnalysisHistoryItem } from '@/types/analysis';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AnalysisResults } from './AnalysisResults';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface HistoryListProps {
  items: AnalysisHistoryItem[];
  onDelete: (id: string) => Promise<boolean>;
  onClearAll: () => Promise<boolean>;
}

export function HistoryList({ items, onDelete, onClearAll }: HistoryListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [clearingAll, setClearingAll] = useState(false);

  const getPriorityBadge = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return <Badge className="bg-priority-high text-white">High</Badge>;
      case 'medium':
        return <Badge className="bg-priority-medium text-white">Medium</Badge>;
      case 'low':
        return <Badge className="bg-priority-low text-white">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    await onDelete(id);
    setDeletingId(null);
  };

  const handleClearAll = async () => {
    setClearingAll(true);
    await onClearAll();
    setClearingAll(false);
  };

  if (items.length === 0) {
    return (
      <Card className="glass-card">
        <CardContent className="p-12 text-center">
          <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No Analysis History
          </h3>
          <p className="text-muted-foreground text-sm">
            Your past MRI analyses will appear here
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header with Clear All */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {items.length} analysis{items.length !== 1 ? 'es' : ''} saved
        </p>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                Clear All History
              </AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete all {items.length} analysis records. 
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction 
                onClick={handleClearAll}
                disabled={clearingAll}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                {clearingAll ? 'Clearing...' : 'Clear All'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* History Items */}
      {items.map((item) => (
        <Card 
          key={item.id} 
          className={cn(
            "glass-card overflow-hidden transition-all duration-300",
            expandedId === item.id && "ring-2 ring-accent/20"
          )}
        >
          <CardContent className="p-0">
            {/* Header */}
            <div 
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-muted/30 transition-colors"
              onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden">
                  {item.image_url ? (
                    <img 
                      src={item.image_url} 
                      alt={item.image_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl">🧠</span>
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{item.image_name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {format(new Date(item.created_at), 'MMM d, yyyy • h:mm a')}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {getPriorityBadge(item.priority)}
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Analysis</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete this analysis? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction 
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        {deletingId === item.id ? 'Deleting...' : 'Delete'}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                
                {expandedId === item.id ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </div>
            
            {/* Expanded Content */}
            {expandedId === item.id && (
              <div className="p-4 pt-0 border-t border-border animate-fade-in">
                <AnalysisResults analysis={item.analysis_result} />
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
