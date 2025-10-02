import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, GraduationCap, Microscope } from "lucide-react";

interface EducationalCardProps {
  title: string;
  description: string;
  type: 'student' | 'researcher' | 'general';
  topic: string;
  onLearnMore?: () => void;
}

export default function EducationalCard({ 
  title, 
  description, 
  type,
  topic,
  onLearnMore 
}: EducationalCardProps) {
  const getIcon = () => {
    switch (type) {
      case 'student': return <GraduationCap className="w-5 h-5" />;
      case 'researcher': return <Microscope className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  const getTypeLabel = () => {
    switch (type) {
      case 'student': return 'For Students';
      case 'researcher': return 'For Researchers';
      default: return 'General';
    }
  };

  return (
    <Card className="p-6 hover-elevate transition-all" data-testid={`card-educational-${type}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center text-chart-2">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              {getTypeLabel()}
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{topic}</span>
          </div>
          
          <h3 className="text-lg font-semibold mb-2" data-testid="text-edu-title">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={onLearnMore}
            data-testid="button-learn-more"
          >
            Learn More
          </Button>
        </div>
      </div>
    </Card>
  );
}
