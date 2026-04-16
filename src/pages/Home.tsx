import { FileImage, FileText, Briefcase, Sparkles, ImageDown, FileType2 } from 'lucide-react';
import ToolCard from '@/components/ToolCard';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function Home() {
  const tools = [
    {
      category: "File Tools",
      items: [
        {
          title: "Image Compressor",
          description: "Reduce image file size without losing quality. Perfect for web optimization.",
          icon: ImageDown,
          to: "/compress-image-online",
          colorClass: "text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
        },
        {
          title: "JPG to PDF",
          description: "Convert multiple JPG images into a single PDF document easily.",
          icon: FileType2,
          to: "/jpg-to-pdf",
          colorClass: "text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400"
        }
      ]
    },
    {
      category: "Career Tools",
      items: [
        {
          title: "Resume Builder",
          description: "Create a professional, ATS-friendly resume in minutes. Export to PDF.",
          icon: Briefcase,
          to: "/resume-builder-free",
          colorClass: "text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400"
        }
      ]
    },
    {
      category: "AI Tools",
      items: [
        {
          title: "AI Text Summarizer",
          description: "Summarize long articles and documents instantly using AI. (Coming Soon)",
          icon: Sparkles,
          to: "#",
          colorClass: "text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400"
        }
      ]
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">
            Fix. Convert. Create.
          </h1>
          <p className="text-lg text-muted-foreground">
            Simple, powerful tools for your daily tasks. No watermarks. Fast results.
          </p>
        </section>

        <div className="flex justify-center">
          <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
        </div>

        {/* Tools Section */}
        <section id="tools" className="scroll-mt-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.flatMap(section => 
              section.items.map((tool, toolIdx) => (
                <ToolCard 
                  key={`${section.category}-${toolIdx}`} 
                  title={tool.title}
                  description={tool.description}
                  icon={tool.icon}
                  to={tool.to}
                  category={section.category}
                  colorClass={tool.colorClass}
                />
              ))
            )}
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-5">
        <AdPlaceholder type="square" className="h-[300px] bg-muted border-dashed border-border" />
        <div className="bg-card rounded-2xl border border-border p-5">
          <h4 className="text-sm mb-3 text-foreground font-semibold">Recently Used</h4>
          <div className="flex items-center gap-2.5 py-2 border-b border-muted text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div> JPG to PDF Converter
          </div>
          <div className="flex items-center gap-2.5 py-2 border-b border-muted text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Resume Builder
          </div>
          <div className="flex items-center gap-2.5 py-2 text-sm text-muted-foreground">
            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Image Compressor
          </div>
        </div>
        <div className="text-xs text-muted-foreground border border-border rounded-xl p-3 bg-card">
          <strong className="text-foreground">SEO Blog</strong><br/>
          <a href="/blog" className="text-primary no-underline block mt-1">How to compress images without losing quality &rarr;</a>
        </div>
      </aside>
    </div>
  );
}
