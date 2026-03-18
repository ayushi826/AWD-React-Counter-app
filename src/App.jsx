import { useState } from "react";
import "./App.css";

export const App = () => {
  const [state, setState] = useState(0);
  const [mode, setMode] = useState(false);

  return (
    <div className={`container ${mode ? "light" : "dark"}`}>
      <h1>{mode ? "Light Mode" : "Dark Mode"}</h1>
      <h1>Count: {state}</h1>

      <button onClick={() => setState(state + 1)}>Increment</button>
      <button onClick={() => setState(state - 1)}>Decrement</button>
      <button onClick={() => setMode(!mode)}>Change Mode</button>
    </div>
  );
};

export default App;