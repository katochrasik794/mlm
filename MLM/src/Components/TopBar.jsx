import ToggleBtn from "./ToggleBtn";
import { useContext } from "react";
import Mycontext from "../Context/Mycontext";

export default function Topbar() {
  const { mode } = useContext(Mycontext);

  return (
    <header className={`flex items-center justify-between p-4 border-b transition-colors duration-200 ${
      mode === "dark"
        ? "bg-gray-900 border-gray-700 text-white"
        : "bg-white border-gray-200 text-gray-700"
    }`}>
      {/* Left side */}
      <div className="flex items-center space-x-4">
        <h1 className={`text-lg font-semibold ${
          mode === "dark" ? "text-gray-100" : "text-gray-800"
        }`}>
          OXO Trading
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        <ToggleBtn />
      </div>
    </header>
  );
}
