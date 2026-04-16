import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ToolCardProps {
  key?: React.Key;
  title: string;
  description: string;
  icon: React.ElementType;
  to: string;
  category?: string;
  colorClass?: string;
}

export default function ToolCard({ title, description, icon: Icon, to, category }: ToolCardProps) {
  return (
    <Link to={to} className="block group">
      <Card className="h-full transition-transform duration-200 hover:-translate-y-1 bg-card border-border rounded-2xl shadow-sm hover:shadow-md">
        <CardContent className="p-6 flex flex-col gap-3">
          {category && (
            <span className="text-[10px] font-bold uppercase text-primary tracking-[0.5px]">
              {category}
            </span>
          )}
          <div className="w-10 h-10 bg-[#EDE9FE] rounded-[10px] flex items-center justify-center text-primary mb-1">
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
