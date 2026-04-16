import { Link, Outlet } from 'react-router-dom';
import { Scissors, Menu, X, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Purple Stitch',
        text: 'Check out these free online tools!',
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-white">
        <div className="container mx-auto px-10 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-primary">
            <Scissors className="w-6 h-6" />
            <span>Purple Stitch</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Tools</Link>
            <Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link>
            <button onClick={handleShare} className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-semibold text-sm border-none cursor-pointer flex items-center gap-2">
              <Share2 className="w-4 h-4" /> Share
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={handleShare} className="p-2 text-purple-600">
              <Share2 className="w-5 h-5" />
            </button>
            <button 
              className="p-2 text-slate-600 dark:text-slate-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-purple-100 dark:border-purple-900/50 bg-white dark:bg-slate-950 px-4 py-4 space-y-4 shadow-lg">
            <Link to="/" className="block font-medium hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>Tools</Link>
            <Link to="/blog" className="block font-medium hover:text-purple-600" onClick={() => setIsMenuOpen(false)}>Blog</Link>
          </div>
        )}
      </header>

      <main className="flex-1 container mx-auto px-10 py-6 max-w-5xl">
        <Outlet />
      </main>

      <footer className="h-12 bg-white border-t border-border flex items-center justify-center px-10 text-xs text-muted-foreground mt-auto">
        &copy; {new Date().getFullYear()} Purple Stitch • Built for Performance • Privacy Policy • Terms of Service
      </footer>
      <Toaster />
    </div>
  );
}
