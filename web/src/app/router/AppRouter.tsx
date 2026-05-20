import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Login } from "../../components/auth/components/Login";
import { Register } from "../../components/auth/components/Register";
import { Contacts } from "../../components/contacts";
import { Connections } from "../../components/connections";
import { Messages } from "../../components/messages";
import { RequireAuth } from "../components/RequireAuth";
import { RequireGuest } from "../components/RequireGuest";
import { AppLayout } from "../layouts/AppLayout";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RequireGuest />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<RequireAuth />}>
          <Route element={<AppLayout />}>
            <Route path="/connections" element={<Connections />} />
            <Route
              path="/connections/:connectionId/contacts"
              element={<Contacts />}
            />
            <Route
              path="/connections/:connectionId/messages"
              element={<Messages />}
            />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/connections" replace />} />
        <Route path="*" element={<Navigate to="/connections" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
