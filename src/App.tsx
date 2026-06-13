import { Navigate, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import { useAuth } from "./store/AuthContext";
import { useCan } from "./store/RbacContext";
import { AppLayout } from "./components/layout/AppLayout";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { RecordsList } from "./pages/RecordsList";
import { RecordForm } from "./pages/RecordForm";
import { RecordDetail } from "./pages/RecordDetail";
import { NewsAdmin } from "./pages/NewsAdmin";
import { Permissions } from "./pages/Permissions";
import { Reports } from "./pages/Reports";
import { Archive } from "./pages/Archive";
import { LookupsAdmin } from "./pages/LookupsAdmin";

function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  const { user } = useAuth();
  const can = useCan();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/correspondence"
          element={<RecordsList kind="correspondence" />}
        />
        <Route
          path="/correspondence/new"
          element={<RecordForm kind="correspondence" />}
        />
        <Route
          path="/correspondence/:id"
          element={<RecordDetail kind="correspondence" />}
        />
        <Route
          path="/correspondence/:id/edit"
          element={<RecordForm kind="correspondence" />}
        />

        <Route path="/assignments" element={<RecordsList kind="assignment" />} />
        <Route
          path="/assignments/new"
          element={<RecordForm kind="assignment" />}
        />
        <Route
          path="/assignments/:id"
          element={<RecordDetail kind="assignment" />}
        />
        <Route
          path="/assignments/:id/edit"
          element={<RecordForm kind="assignment" />}
        />

        {can.manageNews(user?.role, user?.newsAdmin) && (
          <Route path="/news" element={<NewsAdmin />} />
        )}
        {can.viewSettings(user?.role) && (
          <>
            <Route path="/permissions" element={<Permissions />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/lookups" element={<LookupsAdmin />} />
          </>
        )}
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
