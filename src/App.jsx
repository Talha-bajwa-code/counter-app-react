import "./App.css";
import { useState } from "react";

function App() {
  const [number, setNumber] = useState(0);

  return (
    <div className="counter-wrapper">
      <main className="counter-card">
        <header className="counter-header">
          <h2>Tally Counter</h2>
          <span className="subtitle">Digital Tasbeeh & Clicker</span>
        </header>

        <section className="counter-display">
          <div className="number-box">
            <h1 className={number < 0 ? "negative" : ""}>{number}</h1>
          </div>
        </section>

        <footer className="counter-controls">
          <button className="btn btn-sub" onClick={() => setNumber(number - 1)}>
            <span>-</span> Decrease
          </button>
          
          <button className="btn btn-reset" onClick={() => setNumber(0)}>
            Reset
          </button>

          <button className="btn btn-add" onClick={() => setNumber(number + 1)}>
            <span>+</span> Increase
          </button>
        </footer>
      </main>
    </div>
  );
}

export default App;