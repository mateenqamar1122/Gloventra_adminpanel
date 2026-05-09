import { Briefcase, Calendar } from 'lucide-react';
import { Experience } from '../types';

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export const ExperienceTimeline = ({ experiences }: ExperienceTimelineProps) => {
  const sortedExperiences = [...experiences].sort((a, b) => {
    if (a.current && !b.current) return -1;
    if (!a.current && b.current) return 1;
    return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
  });

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  if (experiences.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No experience added yet.
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

      <div className="space-y-6">
        {sortedExperiences.map((exp, index) => (
          <div key={exp.id} className="relative pl-10">
            {/* Timeline dot */}
            <div className={`absolute left-2 top-1 w-5 h-5 rounded-full border-2 flex items-center justify-center
              ${exp.current 
                ? 'bg-primary border-primary' 
                : 'bg-card border-border'
              }`}
            >
              <Briefcase className={`h-2.5 w-2.5 ${exp.current ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
            </div>

            {/* Content */}
            <div className="bg-card rounded-lg p-4 shadow-sm border border-border hover:shadow-md transition-shadow">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-foreground">{exp.title}</h4>
                  <p className="text-primary font-medium">{exp.company}</p>
                  {exp.location && (
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  )}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate!)}
                </div>
              </div>
              {exp.description && (
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">
                  {exp.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
