import { useState } from "react";
import DashboardLayout from "./layout/DashboardLayout";
import CreateGiftCard from "./pages/CreateGiftCard";
import ListGiftCards from "./pages/ListGiftCards";
import CheckGiftCard from "./pages/CheckGiftCard";
import UseGiftCard from "./pages/UseGiftCard";

function App() {
  const [page, setPage] = useState("create");

  // 👉 C’EST ICI qu’on ajoute la ligne :
  window.setPage = setPage;

  const renderPage = () => {
    switch (page) {
      case "create": return <CreateGiftCard />;
      case "list": return <ListGiftCards />;
      case "check": return <CheckGiftCard />;
      case "use": return <UseGiftCard />;
      default: return <CreateGiftCard />;
    }
  };

  return (
    <DashboardLayout>
      {renderPage()}
    </DashboardLayout>
  );
}

export default App;
