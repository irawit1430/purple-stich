import { useState, useRef, ChangeEvent } from 'react';
import imageCompression from 'browser-image-compression';
import { Upload, Download, Image as ImageIcon, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function ImageCompressor() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [compressedFile, setCompressedFile] = useState<File | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [compressedPreview, setCompressedPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setOriginalFile(file);
    setOriginalPreview(URL.createObjectURL(file));
    setCompressedFile(null);
    setCompressedPreview(null);
    
    await compressImage(file);
  };

  const compressImage = async (file: File) => {
    setIsCompressing(true);
    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };
      
      const compressedBlob = await imageCompression(file, options);
      const compressed = new File([compressedBlob], `compressed_${file.name}`, {
        type: compressedBlob.type,
      });
      
      setCompressedFile(compressed);
      setCompressedPreview(URL.createObjectURL(compressed));
      toast.success('Image compressed successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to compress image');
    } finally {
      setIsCompressing(false);
    }
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (!+bytes) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
  };

  const handleDownload = () => {
    if (!compressedFile || !compressedPreview) return;
    const link = document.createElement('a');
    link.href = compressedPreview;
    link.download = compressedFile.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">Image Compressor</h1>
        <p className="text-muted-foreground text-lg">
          Reduce image file size without losing quality. Fast, secure, and runs entirely in your browser.
        </p>
      </div>

      <div className="flex justify-center">
        <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
      </div>

      <Card className="bg-card border-border rounded-2xl shadow-sm">
        <CardContent className="p-6">
          {!originalFile ? (
            <div 
              className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:bg-muted transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              <div className="bg-[#EDE9FE] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-primary">
                <Upload className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-medium mb-2">Upload Image</h3>
              <p className="text-muted-foreground">Click to browse or drag and drop</p>
              <p className="text-xs text-muted-foreground mt-2">Supports JPG, PNG, WebP</p>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Original */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-muted-foreground" /> Original
                    </h3>
                    <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
                      {formatBytes(originalFile.size)}
                    </span>
                  </div>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center border border-border">
                    {originalPreview && (
                      <img src={originalPreview} alt="Original" className="max-w-full max-h-full object-contain" />
                    )}
                  </div>
                </div>

                {/* Compressed */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-primary" /> Compressed
                    </h3>
                    {compressedFile && (
                      <span className="text-sm font-mono bg-[#EDE9FE] text-primary px-2 py-1 rounded">
                        {formatBytes(compressedFile.size)}
                        <span className="ml-2 text-xs opacity-75">
                          (-{Math.round((1 - compressedFile.size / originalFile.size) * 100)}%)
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center border border-border relative">
                    {isCompressing ? (
                      <div className="flex flex-col items-center text-primary">
                        <RefreshCw className="w-8 h-8 animate-spin mb-2" />
                        <span className="text-sm font-medium">Compressing...</span>
                      </div>
                    ) : compressedPreview ? (
                      <img src={compressedPreview} alt="Compressed" className="max-w-full max-h-full object-contain" />
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 border-t border-border">
                <Button variant="outline" onClick={() => {
                  setOriginalFile(null);
                  setOriginalPreview(null);
                  setCompressedFile(null);
                  setCompressedPreview(null);
                }}>
                  Compress Another
                </Button>
                <Button 
                  onClick={handleDownload} 
                  disabled={!compressedFile || isCompressing}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Compressed Image
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="prose dark:prose-invert max-w-none mt-12">
        <h2>How to compress images online?</h2>
        <p>Our free image compressor uses advanced browser-based compression technology to reduce your image file sizes without noticeable quality loss. Your files never leave your device, ensuring complete privacy and security.</p>
        <ul>
          <li><strong>Step 1:</strong> Upload your JPG, PNG, or WebP image.</li>
          <li><strong>Step 2:</strong> Wait a moment while our tool automatically optimizes it.</li>
          <li><strong>Step 3:</strong> Compare the before and after sizes, then download your compressed image.</li>
        </ul>
      </div>
    </div>
  );
}
