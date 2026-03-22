import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { supabase } from "./supabase";

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Offers from "./pages/Offers";
import Negotiation from "./pages/Negotiation";
import Contract from "./pages/Contract";
import ScamProtection from "./pages/ScamProtection";
import AuthScreen from "./pages/AuthScreen";
import BottomNav from "./components/BottomNav";

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user || null);
      setLoadingUser(false);
    };
    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loadingUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950 text-white">
        Chargement...
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <div className="flex-1 pb-16">
        <Routes>
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="/offers" element={<Offers user={user} />} />
          <Route path="/negotiation/:id" element={<Negotiation user={user} />} />
          <Route path="/contract/:id" element={<Contract user={user} />} />
          <Route path="/protection" element={<ScamProtection user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>

      <BottomNav />
    </div>
  );
}
