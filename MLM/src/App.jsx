import "./App.css";
import Navbar from "./Components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Mystate from "./Context/Mystate";
import Dashboard from "./Pages/Dashboard";



function App() {
  return (
    <>
    <Mystate>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Router>
          {/* <Navbar /> */}
          <Dashboard />
          <Routes>
            {/* <Route path="/" element={<Dashboard />}/> */}
          </Routes>
          {/* <Footer /> */}
        </Router>
      </div>
    </Mystate>
    </>
  );
}

export default App;
