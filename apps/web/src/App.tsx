import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./shared/auth/AuthContext";
import { ToastProvider } from "./shared/components";
import { AppShell } from "./shared/layout/AppShell";
import { DesignSystemPage } from "./pages/DesignSystemPage";

export function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/design-system"
              element={
                <AppShell>
                  <DesignSystemPage />
                </AppShell>
              }
            />
            <Route path="*" element={<Navigate to="/design-system" replace />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}