import { useState, useCallback, useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (file: File, preview: string) => void;
  imagePreview: string | null;
  onClear: () => void;
  disabled?: boolean;
}

export function ImageUploader({ 
  onImageSelect, 
  imagePreview, 
  onClear,
  disabled 
}: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      return;
    }
    
    const reader = new FileReader();
    reader.onloadend = () => {
      onImageSelect(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "relative border-2 border-dashed rounded-xl p-8 transition-all duration-300",
          dragActive 
            ? "border-accent bg-accent/5 scale-[1.02]" 
            : "border-border bg-muted/30 hover:border-accent/50 hover:bg-muted/50",
          disabled && "opacity-50 pointer-events-none"
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {imagePreview ? (
          <div className="relative">
            <img
              src={imagePreview}
              alt="MRI Preview"
              className="max-h-72 mx-auto rounded-lg border border-border shadow-lg"
            />
            <Button
              variant="destructive"
              size="icon"
              className="absolute top-2 right-2 h-8 w-8"
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-accent/10 flex items-center justify-center">
              <Upload className="w-8 h-8 text-accent" />
            </div>
            <div>
              <p className="text-foreground font-semibold text-lg">
                Drop your brain MRI scan here
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Supports JPG, PNG, JPEG formats
              </p>
            </div>
            <div className="flex items-center gap-3 justify-center">
              <div className="h-px w-12 bg-border" />
              <span className="text-muted-foreground text-sm">or</span>
              <div className="h-px w-12 bg-border" />
            </div>
            <Button
              type="button"
              onClick={handleButtonClick}
              className="gradient-accent text-accent-foreground"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Browse Files
            </Button>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/jpeg,image/png,image/jpg,image/webp"
          onChange={handleFileInput}
        />
      </div>

      {imagePreview && (
        <Button
          variant="outline"
          className="w-full"
          onClick={handleButtonClick}
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Different Scan
        </Button>
      )}
    </div>
  );
}
