import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Square, RotateCcw, Play, Volume2, VolumeX } from 'lucide-react';
import VideoWindow from '@/components/VideoWindow';
import { getEmbedUrl } from '@/lib/youtube';
import { useState } from 'react';

export default function VideoGrid() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const videoUrl = searchParams.get('url');
  const windowCount = parseInt(searchParams.get('count') || '50', 10);
  const [key, setKey] = useState(0); // For forcing re-render on replay
  const [isMuted, setIsMuted] = useState(true); // Start muted by default

  if (!videoUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-red-600">No Video URL Provided</h1>
          <p className="text-muted-foreground">Please go back and enter a valid YouTube URL.</p>
          <Link to="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const embedUrl = getEmbedUrl(videoUrl);

  if (!embedUrl) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-red-600">Invalid YouTube URL</h1>
          <p className="text-muted-foreground">The provided URL is not a valid YouTube video link.</p>
          <Link to="/">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleStop = () => {
    // Force re-render with autoplay=0 to stop videos
    setKey(prev => prev + 1);
  };

  const handleReplay = () => {
    // Force re-render to restart all videos
    setKey(prev => prev + 1);
  };

  const handlePlayAnother = () => {
    navigate('/');
  };

  const handleToggleSound = () => {
    setIsMuted(prev => !prev);
    // Force re-render to apply new mute state
    setKey(prev => prev + 1);
  };

  // Create array of video windows based on selected count
  const videoWindows = Array.from({ length: windowCount }, (_, index) => (
    <VideoWindow key={`${key}-${index}`} embedUrl={embedUrl} index={index} isMuted={isMuted} />
  ));

  // Dynamic grid classes based on window count
  const getGridClasses = (count: number) => {
    if (count <= 10) return 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5';
    if (count <= 20) return 'grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6';
    if (count <= 30) return 'grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7';
    return 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-10';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <Link to="/">
            <Button variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          
          <h1 className="text-2xl font-bold">{windowCount} Video Windows</h1>
          
          <div className="flex items-center space-x-2 flex-wrap gap-2">
            <Button 
              onClick={handleToggleSound}
              variant={isMuted ? "outline" : "default"}
              size="sm"
              className={isMuted ? "" : "bg-green-600 hover:bg-green-700"}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 mr-2" />
                  Sound Off
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 mr-2" />
                  Sound On
                </>
              )}
            </Button>
            <Button 
              onClick={handleStop}
              variant="destructive"
              size="sm"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop
            </Button>
            <Button 
              onClick={handleReplay}
              variant="outline"
              size="sm"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Replay
            </Button>
            <Button 
              onClick={handlePlayAnother}
              className="bg-blue-600 hover:bg-blue-700"
              size="sm"
            >
              <Play className="w-4 h-4 mr-2" />
              Play Another
            </Button>
          </div>
        </div>
        
        <div className={`grid ${getGridClasses(windowCount)} gap-2`}>
          {videoWindows}
        </div>
      </div>
    </div>
  );
}