import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [timeLeft, setTimeLeft] = useState(20);

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  return (
    <main className="container">
      <h1 className="title">Look Away</h1>
      <p className="subtitle">Your eyes need a break. Look at something 20 feet away for 20 seconds.</p>
      <div className="timer">{timeLeft}</div>
    </main>
  );
}

export default App;
