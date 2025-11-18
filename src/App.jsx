import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    
      <Routes>
        <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
        <Route
          path="/create"
          element={<CreateTask tasks={tasks} setTasks={setTasks} />}
        />
      </Routes>
    
  );
}

export default App;