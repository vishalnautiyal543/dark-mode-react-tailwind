import React from "react";
import ThemeSwitcher from "./components/ThemeSwitcher";
import { useTheme } from "./hooks/useTheme";
import Card from "./components/Card";

const App = () => {
  useTheme();
  return (
    <div className="box-border h-screen dark:bg-black dark:text-white bg-blue-100 text-blue-950 flex flex-col items-center justify-center gap-10  ">
      <ThemeSwitcher/>
      <div className="h-3/4 flex items-center justify-center p">
        <Card/>
      </div>
    </div>
  );
};

export default App;
