import { useState, useRef, ChangeEvent } from 'react';
import { jsPDF } from 'jspdf';
import { Upload, Download, FileType2, X, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function JpgToPdf() {
  const [images, setImages] = useState<{ file: File; preview: string }[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    const validFiles = files.filter((file: File) => file.type.startsWith('image/'));
    if (validFiles.length !== files.length) {
      toast.error('Some files were skipped because they are not images.');
    }

    const newImages = validFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));

    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (index: number) => {
    setImages(prev => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index].preview);
      newImages.splice(index, 1);
      return newImages;
    });
  };

  const convertToPdf = async () => {
    if (images.length === 0) return;
    
    setIsConverting(true);
    try {
      const pdf = new jsPDF();
      
      for (let i = 0; i < images.length; i++) {
        if (i > 0) pdf.addPage();
        
        const img = new Image();
        img.src = images[i].preview;
        
        await new Promise((resolve) => {
          img.onload = resolve;
        });

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        const imgRatio = img.width / img.height;
        const pdfRatio = pdfWidth / pdfHeight;
        
        let finalWidth = pdfWidth;
        let finalHeight = pdfHeight;
        
        if (imgRatio > pdfRatio) {
          finalHeight = pdfWidth / imgRatio;
        } else {
          finalWidth = pdfHeight * imgRatio;
        }
        
        const x = (pdfWidth - finalWidth) / 2;
        const y = (pdfHeight - finalHeight) / 2;
        
        pdf.addImage(img, 'JPEG', x, y, finalWidth, finalHeight);
      }
      
      pdf.save('converted_document.pdf');
      toast.success('PDF generated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to generate PDF');
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">JPG to PDF Converter</h1>
        <p className="text-muted-foreground text-lg">
          Convert multiple JPG, PNG, or WebP images into a single PDF document.
        </p>
      </div>

      <div className="flex justify-center">
        <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
      </div>

      <Card className="bg-card border-border rounded-2xl shadow-sm">
        <CardContent className="p-6">
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-muted transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                multiple
                className="hidden" 
              />
              <div className="bg-[#EDE9FE] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-medium mb-2">Add Images</h3>
              <p className="text-muted-foreground">Click to browse or drag and drop multiple images</p>
            </div>

            {images.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-medium">Selected Images ({images.length})</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden border border-border bg-muted">
                      <img src={img.preview} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                      <button 
                        onClick={() => removeImage(idx)}
                        className="absolute top-2 right-2 bg-black/50 hover:bg-destructive text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 truncate text-center">
                        {idx + 1}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center pt-6 border-t border-border">
                  <Button 
                    onClick={convertToPdf} 
                    disabled={isConverting}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                  >
                    {isConverting ? (
                      <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Converting...</>
                    ) : (
                      <><FileType2 className="w-4 h-4 mr-2" /> Convert to PDF</>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <div className="md:col-span-2 prose dark:prose-invert">
          <h2>Convert JPG to PDF Online Free</h2>
          <p>Combine multiple images into a single PDF document easily. Our tool runs entirely in your browser, meaning your private images are never uploaded to our servers.</p>
          <p>You can upload JPG, PNG, WebP, and other common image formats. The tool will automatically scale your images to fit the PDF pages perfectly.</p>
        </div>
        <div>
          <AdPlaceholder type="square" className="h-[300px] bg-muted border-dashed border-border" />
        </div>
      </div>
    </div>
  );
}
