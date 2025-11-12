import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Models from "./pages/Models";
import ModelDetails from "./pages/ModelDetails";
import AddModel from "./pages/AddModel";
import EditModel from "./pages/EditModel";
import MyModels from "./pages/MyModels";
import MyPurchases from "./pages/MyPurchases";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/models" element={<Models />} />
                  <Route
                    path="/models/:id"
                    element={
                      <ProtectedRoute>
                        <ModelDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/add-model"
                    element={
                      <ProtectedRoute>
                        <AddModel />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/update-model/:id"
                    element={
                      <ProtectedRoute>
                        <EditModel />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/my-models"
                    element={
                      <ProtectedRoute>
                        <MyModels />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/my-purchases"
                    element={
                      <ProtectedRoute>
                        <MyPurchases />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
