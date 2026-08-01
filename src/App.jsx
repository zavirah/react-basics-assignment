import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h1>🚀 My First React App</h1>

        <p className="about">
          Hi! I'm Dominique, a Software Engineering student passionate about
          Frontend Development and creating beautiful web applications.
        </p>

        <div className="counter">
          <h2>{count}</h2>

          <div className="buttons">
            <button className="increase" onClick={increase}>
              Increase
            </button>

            <button className="decrease" onClick={decrease}>
              Decrease
            </button>

            <button className="reset" onClick={reset}>
              Reset
            </button>
          </div>

          <p className={count % 2 === 0 ? "even" : "odd"}>
            {count % 2 === 0 ? "✅ Even Number" : "🔥 Odd Number"}
          </p>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {name && (
            <h3 className="greeting">
              Hello, {name}! Welcome to my React App 🎉
            </h3>
          )}
        </div>

        <footer>
          © {new Date().getFullYear()} | React Basics Assignment
        </footer>
      </div>
    </div>
  );
}

export default App;