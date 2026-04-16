import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AdPlaceholder from '@/components/AdPlaceholder';

export const blogPosts = [
  {
    id: "compress-images-without-losing-quality",
    title: "How to compress images without losing quality",
    excerpt: "Learn the best techniques and tools to reduce image file size while maintaining crisp, clear visuals for your website or app.",
    date: "Oct 15, 2023",
    readTime: "5 min read"
  },
  {
    id: "best-resume-format-freshers",
    title: "Best resume format for freshers",
    excerpt: "Discover the ideal resume structure for recent graduates and entry-level candidates to stand out to recruiters.",
    date: "Oct 22, 2023",
    readTime: "4 min read"
  },
  {
    id: "convert-jpg-to-pdf-online-free",
    title: "Convert JPG to PDF online free",
    excerpt: "A step-by-step guide on how to easily combine multiple JPG images into a single PDF document without paying a dime.",
    date: "Nov 05, 2023",
    readTime: "3 min read"
  },
  {
    id: "reduce-image-size-website",
    title: "Reduce image size for website",
    excerpt: "Why image optimization is crucial for SEO and page load speed, and how to implement it effectively.",
    date: "Nov 12, 2023",
    readTime: "6 min read"
  },
  {
    id: "free-resume-builder-students",
    title: "Free resume builder for students",
    excerpt: "How students can leverage free tools to create professional, ATS-friendly resumes for internships and first jobs.",
    date: "Nov 19, 2023",
    readTime: "4 min read"
  }
];

export default function Blog() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">Purple Stitch Blog</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Tips, tutorials, and guides on productivity, career growth, and digital tools.
        </p>
      </div>

      <div className="flex justify-center">
        <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
      </div>

      <div className="grid md:grid-cols-[1fr_280px] gap-8">
        <div className="space-y-6">
          {blogPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="block group">
              <Card className="transition-transform duration-200 hover:-translate-y-1 bg-card border-border rounded-2xl shadow-sm hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 text-primary font-medium text-sm flex items-center gap-1">
                    Read article <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        
        <aside className="space-y-8">
          <AdPlaceholder type="square" className="h-[300px] bg-muted border-dashed border-border" />
        </aside>
      </div>
    </div>
  );
}
