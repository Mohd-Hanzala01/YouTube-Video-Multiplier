import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Youtube } from 'lucide-react';
import { isValidYouTubeUrl } from '@/lib/youtube';
import { toast } from 'sonner';

export default function Index() {
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (windowCount: number) => {
    if (!videoUrl.trim()) {
      toast.error('Please enter a YouTube video URL');
      return;
    }

    if (!isValidYouTubeUrl(videoUrl)) {
      toast.error('Please enter a valid YouTube video URL');
      return;
    }

    setIsLoading(true);
    
    // Navigate to video grid page with URL and window count parameters
    navigate(`/video-grid?url=${encodeURIComponent(videoUrl)}&count=${windowCount}`);
    
    setIsLoading(false);
  };

  const windowOptions = [
    { count: 10, color: 'bg-blue-600 hover:bg-blue-700' },
    { count: 20, color: 'bg-green-600 hover:bg-green-700' },
    { count: 30, color: 'bg-orange-600 hover:bg-orange-700' },
    { count: 50, color: 'bg-red-600 hover:bg-red-700' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 via-white to-red-50 p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Youtube className="w-12 h-12 text-red-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Video Multiplier
            </h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Enter a YouTube video URL and choose how many windows to display
          </p>
        </div>

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Play className="w-5 h-5 text-red-600" />
              <span>YouTube Video URL</span>
            </CardTitle>
            <CardDescription>
              Paste any YouTube video link or YouTube Shorts below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="video-url">Video URL</Label>
              <Input
                id="video-url"
                type="url"
                placeholder="https://www.youtube.com/watch?v=... or youtube.com/shorts/..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full"
              />
            </div>
            
            <div className="space-y-3">
              <Label>Choose Number of Windows</Label>
              <div className="grid grid-cols-2 gap-3">
                {windowOptions.map(({ count, color }) => (
                  <Button
                    key={count}
                    onClick={() => handleSubmit(count)}
                    className={`${color} text-white font-medium`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>Loading...</>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Play in {count}
                      </>
                    )}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          <p>Supported formats:</p>
          <p className="font-mono text-xs mt-1">
            youtube.com/watch?v=... • youtu.be/... • youtube.com/shorts/... • youtube.com/embed/...
          </p>
        </div>
      </div>
    </div>
  );
}