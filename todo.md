YouTube Video Multiplier - MVP Todo
Files to Create/Modify:
src/pages/Index.tsx - Main landing page with YouTube URL input form
src/pages/VideoGrid.tsx - Page displaying 50 video windows
src/App.tsx - Update routing to include video grid page
src/components/VideoWindow.tsx - Individual video window component
src/lib/youtube.ts - Utility functions for YouTube URL processing
index.html - Update title and meta description
Features:
Input form for YouTube video URL
URL validation and conversion to embed format
Grid layout displaying 50 video instances
Responsive design that works on different screen sizes
Navigation between input page and video grid page
Implementation Notes:
Use React Router for navigation between pages
Convert YouTube URLs to embed format (youtube.com/embed/VIDEO_ID)
Use CSS Grid for optimal layout of 50 video windows
Each video window will be an iframe with YouTube embed
Simple, clean UI with Shadcn components