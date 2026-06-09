import { Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Landing from "./pages/Landing.jsx";
import Quiz from "./pages/Quiz.jsx";
import Shop from "./pages/Shop.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Reports from "./pages/Reports.jsx";
import Popups from "./pages/Popups.jsx";
import Apply from "./pages/Apply.jsx";
import Login from "./pages/Login.jsx";

function NotFound() {
  return (
    <div className="grid min-h-[70dvh] place-items-center px-5 text-center">
      <div>
        <h1 className="display text-5xl">404</h1>
        <p className="mt-3 text-[color:var(--text-2)]">That page isn't on the shelf.</p>
        <Link to="/" className="btn-primary mt-6">Back to Verdé</Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/popups"
          element={
            <ProtectedRoute>
              <Popups />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}