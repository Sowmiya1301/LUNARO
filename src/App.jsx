import { useState } from "react";
import Sidebar from "./components/Sidebar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex bg-app ">
      <Sidebar />
    </div>
  );
}

export default App;
