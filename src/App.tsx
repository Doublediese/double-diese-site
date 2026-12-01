import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LeggioPage from "./pages/LeggioPage";
import ModeleEconomiquePage from "./pages/ModeleEconomiquePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/leggio" element={<LeggioPage />} />
          {/* Offre commune avec DOTS (Marielle Garagnani), 1er décembre 2026 */}
          <Route path="/modele-economique" element={<ModeleEconomiquePage />} />
          {/* Ancienne adresse (Da Capo, renommé Leggio le 24 novembre 2026) : liens déjà envoyés */}
          <Route path="/da-capo" element={<Navigate to="/leggio" replace />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
