import { useNavigate } from "react-router-dom";
import ToggleBtn from "./ToggleBtn";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className=" text-white px-6 py-4 shadow-md flex items-center justify-between">
      {/* Left side - App name */}
      <h1
        className="text-2xl font-bold cursor-pointer text-purple-400 ml-2 sm:ml-4 lg:ml-1"
        onClick={() => navigate("/")}
      >
        CRM
      </h1>

      {/* Right side */}
      <ToggleBtn />
    </nav>
  );
}