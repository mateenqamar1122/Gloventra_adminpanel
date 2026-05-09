import { useState } from 'react';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SkillBadge } from './SkillBadge';
import { Skill, AVAILABLE_SKILLS } from '../types';
import { cn } from '@/lib/utils';

interface SkillsManagerProps {
  selectedSkills: Skill[];
  onAdd: (skill: Skill) => void;
  onRemove: (skillId: string) => void;
}

export const SkillsManager = ({ selectedSkills, onAdd, onRemove }: SkillsManagerProps) => {
  const [open, setOpen] = useState(false);

  const availableToAdd = AVAILABLE_SKILLS.filter(
    skill => !selectedSkills.find(s => s.id === skill.id)
  );

  // Group skills by category
  const groupedSkills = availableToAdd.reduce((acc, skill) => {
    const category = skill.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="space-y-4">
      {/* Selected Skills */}
      <div className="flex flex-wrap gap-2 min-h-[40px] p-3 border border-input rounded-lg bg-background">
        {selectedSkills.length === 0 ? (
          <span className="text-muted-foreground text-sm">No skills selected</span>
        ) : (
          selectedSkills.map(skill => (
            <SkillBadge
              key={skill.id}
              skill={skill}
              onRemove={() => onRemove(skill.id)}
            />
          ))
        )}
      </div>

      {/* Add Skills Dropdown */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" className="w-full justify-between">
            <span className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Skills
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0 bg-popover" align="start">
          <Command>
            <CommandInput placeholder="Search skills..." />
            <CommandList>
              <CommandEmpty>No skill found.</CommandEmpty>
              {Object.entries(groupedSkills).map(([category, skills]) => (
                <CommandGroup key={category} heading={category}>
                  {skills.map((skill) => (
                    <CommandItem
                      key={skill.id}
                      value={skill.name}
                      onSelect={() => {
                        onAdd(skill);
                        setOpen(false);
                      }}
                      className="cursor-pointer"
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          selectedSkills.find(s => s.id === skill.id) ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {skill.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
