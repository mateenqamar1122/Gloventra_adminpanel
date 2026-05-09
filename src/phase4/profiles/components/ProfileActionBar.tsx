import { Download, Mail, MessageCircle, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

interface ProfileActionBarProps {
  email: string;
  resumeUrl?: string;
  fullName: string;
}

export const ProfileActionBar = ({ email, resumeUrl, fullName }: ProfileActionBarProps) => {
  const handleShare = async () => {
    try {
      await navigator.share({
        title: `${fullName}'s Profile`,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      toast({ title: 'Link copied!', description: 'Profile link copied to clipboard' });
    }
  };

  const handleContact = () => {
    window.location.href = `mailto:${email}?subject=Reaching out from your profile`;
  };

  const handleDownloadResume = () => {
    if (resumeUrl) {
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = `${fullName.replace(/\s+/g, '_')}_Resume.pdf`;
      link.click();
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border shadow-lg md:sticky md:bottom-auto md:left-auto md:right-auto md:shadow-none md:border-none md:bg-transparent">
      <div className="container mx-auto px-4 py-3 md:p-0">
        <div className="flex gap-2 md:flex-col">
          {resumeUrl && (
            <Button onClick={handleDownloadResume} className="flex-1 md:w-full">
              <Download className="h-4 w-4 mr-2" />
              Download Resume
            </Button>
          )}
          <Button variant="secondary" onClick={handleContact} className="flex-1 md:w-full">
            <Mail className="h-4 w-4 mr-2" />
            Contact Me
          </Button>
          <Button variant="outline" onClick={handleShare} className="md:w-full">
            <Share2 className="h-4 w-4 md:mr-2" />
            <span className="hidden md:inline">Share</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
