import { nanoid } from "nanoid";
import "./App.css";
import Die from "./components/Die";
import { useState } from "react";
import Confetti from "react-confetti";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const gameWon = dice.every(
    (die) => die.isHeld && die.value === dice[0].value,
  );

  console.log(gameWon);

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

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice());
    } else {
      setDice(
        dice.map((die) => {
          return die.isHeld
            ? die
            : { ...die, value: Math.ceil(Math.random() * 6) };
        }),
      );
    }
  }

  function hold(id) {
    setDice(
      dice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }

  const diceElements = dice.map((die) => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => hold(die.id)}
    />
  ));

  return (
    <main>
      {gameWon ? <Confetti /> : null}
      <h1>Tenzie</h1>
      <div className="dice-container">{diceElements}</div>
      <button onClick={rollDice}>{gameWon ? "New Game" : "Roll"}</button>
    </main>
  );
}

export default App;
