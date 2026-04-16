import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { blogPosts } from './Blog';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4">Post not found</h1>
        <Link to="/blog" className="text-purple-600 hover:underline">Return to blog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <Link to="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to blog
      </Link>

      <div className="space-y-4">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-br from-primary to-[#C084FC] bg-clip-text text-transparent">{post.title}</h1>
      </div>

      <div className="flex justify-center my-8">
        <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
      </div>

      <div className="grid md:grid-cols-[1fr_280px] gap-12">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead text-xl text-muted-foreground">
            {post.excerpt}
          </p>
          
          <h2>Introduction</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>

          <div className="my-8 flex justify-center">
            <AdPlaceholder type="banner" className="h-[90px] w-full max-w-[728px] bg-muted border-dashed border-border" />
          </div>

          <h2>Key Takeaways</h2>
          <ul>
            <li>First important point about {post.title.toLowerCase()}</li>
            <li>Second crucial aspect to consider</li>
            <li>Third actionable tip you can apply today</li>
          </ul>

          <h2>Deep Dive</h2>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>

          <h2>Conclusion</h2>
          <p>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
          </p>
        </div>

        <aside className="space-y-8">
          <AdPlaceholder type="square" className="h-[300px] bg-muted border-dashed border-border" />
          
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="font-bold text-lg mb-2">Try our free tools</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Boost your productivity with our suite of free online tools.
            </p>
            <div className="space-y-2">
              <Link to="/compress-image-online" className="block text-sm text-primary hover:underline">→ Image Compressor</Link>
              <Link to="/jpg-to-pdf" className="block text-sm text-primary hover:underline">→ JPG to PDF Converter</Link>
              <Link to="/resume-builder-free" className="block text-sm text-primary hover:underline">→ Resume Builder</Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
