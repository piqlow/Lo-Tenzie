import { nanoid } from "nanoid";
import "./App.css";
import Die from "./components/Die";

function App() {
  function generateAllNewDice() {
    return Array(10)
      .fill()
      .map(() => {
        return {
          id: nanoid(),
          value: Math.ceil(Math.random() * 6),
          isHeld: false,
        };
      });
  }

  return (
    <main>
      <h1>Tenzie</h1>

      <div className="dice-container">
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
        <Die />
      </div>
    </main>
  );
}

export default App;
