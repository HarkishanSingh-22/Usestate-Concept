import "./App.css";
import { useState } from "react";
import Todo from "./Component/Todo";
import ThemeChange from "./Component/Theme";
import "bootstrap-icons/font/bootstrap-icons.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <>
      <ThemeChange darkMode={darkMode} setDarkMode={setDarkMode} />
      <Todo darkMode={darkMode} />
    </>
  );
}

export default App;
