interface VideoWindowProps {
  embedUrl: string;
  index: number;
  isMuted?: boolean;
}

export default function VideoWindow({ embedUrl, index, isMuted = true }: VideoWindowProps) {
  // Modify the embed URL to include mute parameter
  const muteParam = isMuted ? '&mute=1' : '&mute=0';
  const finalEmbedUrl = embedUrl.includes('mute=') 
    ? embedUrl.replace(/mute=[01]/, `mute=${isMuted ? '1' : '0'}`)
    : embedUrl + muteParam;

  return (
    <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden shadow-sm border">
      <iframe
        src={finalEmbedUrl}
        title={`Video Window ${index + 1}`}
        className="w-full h-full"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}