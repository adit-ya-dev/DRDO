// components/dashboard/SignalCard.tsx
import { FileText, DollarSign, Sparkles, Activity } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Signal type definition
export interface Signal {
  id: string;
  title: string;
  type: 'patent' | 'funding' | 'publication' | 'breakthrough';
  tech: string;
  date: string;
  importance: 'high' | 'medium' | 'low';
  value?: string;
  score?: number;
  description?: string;
}

interface SignalCardProps {
  signal: Signal;
}

const getSignalIcon = (type: Signal["type"]) => {
  switch (type) {
    case "patent": return FileText
    case "funding": return DollarSign
    case "publication": return FileText
    case "breakthrough": return Sparkles
    default: return Activity
  }
}

const getImportanceBadge = (importance: Signal["importance"]) => {
  const variants = {
    high: "destructive",
    medium: "default",
    low: "secondary"
  }
  return variants[importance] as "destructive" | "default" | "secondary"
}

export default function SignalCard({ signal }: SignalCardProps) {
  const SignalIcon = getSignalIcon(signal.type)
  
  return (
    <Card className="border-l-4 border-l-primary hover:shadow-md transition-shadow cursor-pointer group">
      <CardContent className="pt-4">
        {/* Icon and Importance Badge */}
        <div className="flex items-start justify-between mb-2">
          <SignalIcon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
          <Badge variant={getImportanceBadge(signal.importance)} className="text-xs">
            {signal.importance}
          </Badge>
        </div>
        
        {/* Title */}
        <p className="text-sm font-medium line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {signal.title}
        </p>
        
        {/* Description (if available) */}
        {signal.description && (
          <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
            {signal.description}
          </p>
        )}
        
        {/* Tech and Date */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="truncate flex-1">{signal.tech}</span>
          <span className="ml-2 flex-shrink-0">{signal.date}</span>
        </div>
        
        {/* Value and Score */}
        {(signal.value || signal.score !== undefined) && (
          <div className="mt-2 flex items-center gap-2">
            {signal.value && (
              <Badge variant="outline" className="text-xs">{signal.value}</Badge>
            )}
            {signal.score !== undefined && (
              <div className="flex items-center gap-1 text-xs">
                <span className="font-semibold">{signal.score}</span>
                <span className="text-green-400">▲</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}