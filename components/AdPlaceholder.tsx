export default function AdPlaceholder({ className = "", type = "banner" }: { className?: string, type?: "banner" | "sidebar" | "square" }) {
  const dimensions = {
    banner: "h-24 w-full max-w-3xl",
    sidebar: "h-[600px] w-full max-w-[300px]",
    square: "h-64 w-full max-w-[300px]"
  };

  return (
    <div className={`bg-muted border border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground overflow-hidden relative ${dimensions[type]} ${className}`}>
      <span className="text-xs font-medium uppercase tracking-widest mb-1">Advertisement</span>
      <span className="text-sm">Google AdSense Placeholder</span>
      {/* In a real app, you would insert the <ins className="adsbygoogle" ...></ins> here */}
    </div>
  );
}
