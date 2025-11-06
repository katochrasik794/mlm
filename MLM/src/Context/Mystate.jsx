import { useState } from "react";
import Mycontext from "./Mycontext";
import PropTypes from "prop-types";

function Mystate(props) {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.documentElement.classList.add('dark');
    } else {
      setMode("light");
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <Mycontext.Provider value={{ mode, toggleMode }}>
      {props.children}
    </Mycontext.Provider>
  );
}
Mystate.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Mystate;