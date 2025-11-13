import React, { useState } from "react";
import "./AppCount.css";

function AppCount() {
  const [value, setValue] = useState(0);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(input);
    if (!isNaN(num)) setValue(num);
    setInput("");
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Enter a Value</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter value"
          />
          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>

      <div className="card">
        <h2><u>Output</u></h2>
        <p>Value: {value}</p>
        <div className="btn-group">
          <button onClick={() => setValue(value + 1)} className="inc">+ Increment</button>
          <button onClick={() => setValue(value - 1)} className="dec">− Decrement</button>
        </div>
        <button onClick={() => { setValue(0); setInput(""); }} className="reset">
          Reset
        </button>
      </div>
    </div>
  );
}

export default AppCount;
