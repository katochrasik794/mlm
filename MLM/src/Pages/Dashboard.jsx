import { useState, useContext } from "react";
import Sidebar from "../Components/Sidebar";
import Dash from "./Dash";
import Topbar from "../Components/TopBar";
import Mycontext from "../Context/Mycontext";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const { mode } = useContext(Mycontext);

  return (
    <div className={`flex h-screen transition-colors duration-200 ${
      mode === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-900"
    }`}>
      <Sidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="flex flex-col flex-1">
        <Topbar setActivePage={setActivePage} />
        <main className={`flex-1 overflow-auto ${mode === "dark" ? "bg-gray-800" : "bg-white"}`}>
          {activePage === "Dashboard" && <Dash />} 
        </main>
      </div>
    </div>
  );
}