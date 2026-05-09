import React, { useState, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  RotateCw,
  Maximize2,
  Minimize2,
  FileText,
  Eye,
  BookOpen,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

interface PDFDocument {
  id: string;
  title: string;
  url: string;
  totalPages: number;
  thumbnail?: string;
}

interface PDFProgress {
  pdfId: string;
  currentPage: number;
  totalPages: number;
  lastViewedAt: Date;
  isCompleted: boolean;
  completedAt?: Date;
  timeSpent: number;
}

interface PDFViewerProps {
  document: PDFDocument;
  onProgress?: (progress: PDFProgress) => void;
  onComplete?: () => void;
  onPageChange?: (page: number) => void;
  className?: string;
  showControls?: boolean;
  initialPage?: number;
}

export const PDFViewer: React.FC<PDFViewerProps> = ({
  document: pdfDocument,
  onProgress,
  onComplete,
  onPageChange,
  className,
  showControls = true,
  initialPage = 1
}) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [progress, setProgress] = useState<PDFProgress | null>(null);
  const [pageInput, setPageInput] = useState(currentPage.toString());
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewStartTime] = useState(Date.now());

  // Load saved progress
  useEffect(() => {
    const savedProgress = localStorage.getItem(`pdf_progress_${pdfDocument.id}`);
    if (savedProgress) {
      const progressData = JSON.parse(savedProgress);
      setProgress(progressData);
      setCurrentPage(progressData.currentPage);
      setPageInput(progressData.currentPage.toString());
    }
  }, [pdfDocument.id]);

  // Save progress
  const saveProgress = useCallback((page: number, completed: boolean = false) => {
    const now = new Date();
    const timeSpent = (Date.now() - viewStartTime) / 1000;

    const progressData: PDFProgress = {
      pdfId: pdfDocument.id,
      currentPage: page,
      totalPages: pdfDocument.totalPages,
      lastViewedAt: now,
      isCompleted: completed,
      completedAt: completed ? now : progress?.completedAt,
      timeSpent: (progress?.timeSpent || 0) + timeSpent
    };

    setProgress(progressData);
    localStorage.setItem(`pdf_progress_${pdfDocument.id}`, JSON.stringify(progressData));
    onProgress?.(progressData);

    if (completed && !progress?.isCompleted) {
      onComplete?.();
    }
  }, [pdfDocument.id, pdfDocument.totalPages, progress, onProgress, onComplete, viewStartTime]);

  // Auto-save progress when page changes
  useEffect(() => {
    const timer = setTimeout(() => {
      const completed = currentPage >= pdfDocument.totalPages;
      saveProgress(currentPage, completed);
    }, 2000); // Save after 2 seconds of being on the same page

    return () => clearTimeout(timer);
  }, [currentPage, pdfDocument.totalPages, saveProgress]);

  // Handle page navigation
  const goToPage = (page: number) => {
    const newPage = Math.max(1, Math.min(page, pdfDocument.totalPages));
    setCurrentPage(newPage);
    setPageInput(newPage.toString());
    onPageChange?.(newPage);
  };

  const nextPage = () => {
    if (currentPage < pdfDocument.totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const previousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  const handlePageInputChange = (value: string) => {
    setPageInput(value);
  };

  const handlePageInputSubmit = () => {
    const page = parseInt(pageInput, 10);
    if (!isNaN(page)) {
      goToPage(page);
    } else {
      setPageInput(currentPage.toString());
    }
  };

  // Handle zoom
  const handleZoom = (newZoom: number) => {
    setZoom(Math.max(25, Math.min(400, newZoom)));
  };

  const zoomIn = () => handleZoom(zoom + 25);
  const zoomOut = () => handleZoom(zoom - 25);
  const resetZoom = () => handleZoom(100);

  // Handle rotation
  const rotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  // Handle fullscreen
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Handle download
  const handleDownload = () => {
    const link = window.document.createElement('a');
    link.href = pdfDocument.url;
    link.download = `${pdfDocument.title}.pdf`;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  };

  // Mark as read
  const markAsRead = () => {
    saveProgress(pdfDocument.totalPages, true);
  };

  // Calculate progress percentage
  const progressPercentage = (currentPage / pdfDocument.totalPages) * 100;

  // Simulate PDF loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [pdfDocument.url]);

  return (
    <TooltipProvider>
      <div
        className={cn("flex flex-col h-full bg-background", className)}
        tabIndex={0}
        onKeyDown={(e) => {
          switch (e.key) {
            case 'ArrowLeft':
            case 'PageUp':
              e.preventDefault();
              previousPage();
              break;
            case 'ArrowRight':
            case 'PageDown':
              e.preventDefault();
              nextPage();
              break;
            case '=':
            case '+':
              e.preventDefault();
              zoomIn();
              break;
            case '-':
              e.preventDefault();
              zoomOut();
              break;
            case 'r':
            case 'R':
              e.preventDefault();
              rotate();
              break;
            case 'f':
            case 'F':
              e.preventDefault();
              toggleFullscreen();
              break;
            case '0':
              e.preventDefault();
              resetZoom();
              break;
          }
        }}
      >
        {/* Header Controls */}
        {showControls && (
          <Card className="rounded-none border-x-0 border-t-0">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <CardTitle className="text-lg">{pdfDocument.title}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Page {currentPage} of {pdfDocument.totalPages}</span>
                        {progress?.isCompleted && (
                          <Badge variant="secondary" className="gap-1">
                            <Eye className="h-3 w-3" />
                            Read
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Search */}
                  <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search in PDF..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-40 h-8"
                    />
                  </div>

                  <Separator orientation="vertical" className="h-6" />

                  {/* Mark as Read */}
                  {!progress?.isCompleted && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={markAsRead}
                          className="gap-2"
                        >
                          <BookOpen className="h-4 w-4" />
                          Mark as Read
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        Mark this document as completed
                      </TooltipContent>
                    </Tooltip>
                  )}

                  {/* Download */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDownload}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Download PDF</TooltipContent>
                  </Tooltip>

                  {/* Fullscreen */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleFullscreen}
                      >
                        {isFullscreen ? (
                          <Minimize2 className="h-4 w-4" />
                        ) : (
                          <Maximize2 className="h-4 w-4" />
                        )}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <Progress value={progressPercentage} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress: {Math.round(progressPercentage)}%</span>
                  {progress?.timeSpent && (
                    <span>Time spent: {Math.round(progress.timeSpent / 60)} minutes</span>
                  )}
                </div>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Navigation Controls */}
        {showControls && (
          <Card className="rounded-none border-x-0 border-t-0">
            <CardContent className="py-3">
              <div className="flex items-center justify-between">
                {/* Page Navigation */}
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={previousPage}
                        disabled={currentPage <= 1}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Previous Page</TooltipContent>
                  </Tooltip>

                  <div className="flex items-center gap-2">
                    <Input
                      value={pageInput}
                      onChange={(e) => handlePageInputChange(e.target.value)}
                      onBlur={handlePageInputSubmit}
                      onKeyDown={(e) => e.key === 'Enter' && handlePageInputSubmit()}
                      className="w-16 text-center text-sm"
                    />
                    <span className="text-sm text-muted-foreground">
                      of {pdfDocument.totalPages}
                    </span>
                  </div>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={nextPage}
                        disabled={currentPage >= pdfDocument.totalPages}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Next Page</TooltipContent>
                  </Tooltip>
                </div>

                {/* Zoom Controls */}
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={zoomOut}
                        disabled={zoom <= 25}
                      >
                        <ZoomOut className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Zoom Out</TooltipContent>
                  </Tooltip>

                  <Select value={zoom.toString()} onValueChange={(value) => handleZoom(parseInt(value))}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="25">25%</SelectItem>
                      <SelectItem value="50">50%</SelectItem>
                      <SelectItem value="75">75%</SelectItem>
                      <SelectItem value="100">100%</SelectItem>
                      <SelectItem value="125">125%</SelectItem>
                      <SelectItem value="150">150%</SelectItem>
                      <SelectItem value="200">200%</SelectItem>
                      <SelectItem value="300">300%</SelectItem>
                      <SelectItem value="400">400%</SelectItem>
                    </SelectContent>
                  </Select>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={zoomIn}
                        disabled={zoom >= 400}
                      >
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Zoom In</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" onClick={resetZoom}>
                        Fit
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Fit to Width</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" onClick={rotate}>
                        <RotateCw className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Rotate</TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* PDF Content Area */}
        <div className={cn(
          "flex-1 overflow-auto bg-gray-100 p-4",
          isFullscreen && "fixed inset-0 z-50 bg-white"
        )}>
          <div className="flex justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                <p className="text-muted-foreground">Loading PDF...</p>
              </div>
            ) : (
              <div className="bg-white shadow-lg">
                {/* Simulated PDF Page */}
                <div
                  className="bg-white border"
                  style={{
                    width: `${(8.5 * zoom) / 100 * 96}px`, // 8.5 inches at current zoom
                    height: `${(11 * zoom) / 100 * 96}px`, // 11 inches at current zoom
                    transform: `rotate(${rotation}deg)`,
                    transformOrigin: 'center center'
                  }}
                >
                  {/* Simulated PDF Content */}
                  <div className="p-8 h-full flex flex-col justify-between text-gray-800">
                    <div>
                      <h1 className="text-2xl font-bold mb-4">{pdfDocument.title}</h1>
                      <h2 className="text-lg font-semibold mb-4">Page {currentPage}</h2>
                      <div className="space-y-4 text-sm leading-relaxed">
                        <p>
                          This is a simulated PDF page content. In a real implementation,
                          this would be replaced with actual PDF rendering using libraries
                          like PDF.js or react-pdf.
                        </p>
                        <p>
                          The viewer supports all the required features including page navigation,
                          zoom controls, rotation, fullscreen mode, download functionality,
                          and progress tracking.
                        </p>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                          enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                        </p>
                        {currentPage === pdfDocument.totalPages && (
                          <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded">
                            <p className="text-green-800 font-medium">
                              🎉 You've reached the end of the document!
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-xs text-gray-500 text-center">
                      Page {currentPage} of {pdfDocument.totalPages}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Keyboard Shortcuts Help */}
        {showControls && (
          <div className="text-xs text-muted-foreground text-center py-2 border-t">
            <span>Shortcuts: </span>
            <span className="font-mono">← →</span> Navigate •
            <span className="font-mono">+ -</span> Zoom •
            <span className="font-mono">R</span> Rotate •
            <span className="font-mono">F</span> Fullscreen
          </div>
        )}
      </div>
    </TooltipProvider>
  );
};
