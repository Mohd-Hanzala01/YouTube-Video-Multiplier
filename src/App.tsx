// App.tsx
import React from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import VideoGrid from "./pages/VideoGrid";
import NotFound from "./pages/NotFound";

// ✅ Correct path + correct casing + capitalized
import Footer from "./components/ui/Footer";

const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            {/* main content */}
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/video-grid" element={<VideoGrid />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            {/* footer */}
            <Footer /> {/* use your component */}
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
