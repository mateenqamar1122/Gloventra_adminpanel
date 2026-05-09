import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Edit3,
  Trash2,
  Clock,
  Save,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface LectureNote {
  id: string;
  timestamp: number;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

interface LectureNotesSectionProps {
  notes: LectureNote[];
  currentTime: number;
  duration: number;
  onAddNote: (content: string, timestamp: number) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
  onJumpToTime: (timestamp: number) => void;
  className?: string;
}

export const LectureNotesSection: React.FC<LectureNotesSectionProps> = ({
  notes,
  currentTime,
  duration: _duration,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onJumpToTime,
  className
}) => {
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteTimestamp, setNewNoteTimestamp] = useState('');
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);

  const formatTime = (time: number) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const parseTimeString = (timeString: string): number => {
    const parts = timeString.split(':').map(p => parseInt(p, 10));
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    } else if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 0;
  };

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      const timestamp = newNoteTimestamp
        ? parseTimeString(newNoteTimestamp)
        : Math.floor(currentTime);

      onAddNote(newNoteContent.trim(), timestamp);
      setNewNoteContent('');
      setNewNoteTimestamp('');
      setShowAddDialog(false);
    }
  };

  const handleAddNoteAtCurrentTime = () => {
    setNewNoteTimestamp(formatTime(currentTime));
    setShowAddDialog(true);
  };

  const handleEditNote = (note: LectureNote) => {
    setEditingNote(note.id);
    setEditContent(note.content);
  };

  const handleSaveEdit = () => {
    if (editingNote && editContent.trim()) {
      onUpdateNote(editingNote, editContent.trim());
      setEditingNote(null);
      setEditContent('');
    }
  };

  const handleCancelEdit = () => {
    setEditingNote(null);
    setEditContent('');
  };

  const sortedNotes = [...notes].sort((a, b) => a.timestamp - b.timestamp);

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Lecture Notes
            <Badge variant="outline">{notes.length}</Badge>
          </CardTitle>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAddNoteAtCurrentTime}
              className="gap-2"
            >
              <Plus className="h-3 w-3" />
              Add at {formatTime(currentTime)}
            </Button>

            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Plus className="h-3 w-3" />
                  Add Note
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Note</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Timestamp</label>
                    <Input
                      placeholder="mm:ss or hh:mm:ss"
                      value={newNoteTimestamp}
                      onChange={(e) => setNewNoteTimestamp(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Leave empty to use current time ({formatTime(currentTime)})
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Note Content</label>
                    <Textarea
                      placeholder="Enter your note..."
                      value={newNoteContent}
                      onChange={(e) => setNewNoteContent(e.target.value)}
                      rows={4}
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowAddDialog(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddNote}
                      disabled={!newNoteContent.trim()}
                    >
                      Add Note
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {notes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>No notes yet</p>
            <p className="text-sm">Add your first note to get started</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {sortedNotes.map((note) => (
              <div
                key={note.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border transition-colors",
                  "hover:bg-accent cursor-pointer"
                )}
              >
                {/* Timestamp */}
                <div className="flex flex-col items-center gap-1 min-w-0">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs font-mono"
                    onClick={() => onJumpToTime(note.timestamp)}
                  >
                    <Clock className="h-3 w-3 mr-1" />
                    {formatTime(note.timestamp)}
                  </Button>
                  {Math.abs(note.timestamp - currentTime) <= 5 && (
                    <Badge variant="secondary" className="text-xs px-1 py-0">
                      Current
                    </Badge>
                  )}
                </div>

                {/* Note Content */}
                <div className="flex-1 min-w-0">
                  {editingNote === note.id ? (
                    <div className="space-y-2">
                      <Textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="min-h-[60px]"
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={handleSaveEdit}>
                          <Save className="h-3 w-3 mr-1" />
                          Save
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCancelEdit}
                        >
                          <X className="h-3 w-3 mr-1" />
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {note.content}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-muted-foreground">
                          {note.createdAt.toLocaleDateString()}
                        </span>
                        {note.updatedAt > note.createdAt && (
                          <span className="text-xs text-muted-foreground">
                            • Updated {note.updatedAt.toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>

                {/* Actions */}
                {editingNote !== note.id && (
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditNote(note);
                      }}
                    >
                      <Edit3 className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteNote(note.id);
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
