
import { useState, useEffect } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import GameModal from "./components/GameModal";
import "./App.css";

const WORDS = ["APPLE", "GRAPE", "PLANT", "BRAIN", "CHAIR"];

function App() {
  const [solutionWord, setSolutionWord] = useState(
    () => WORDS[Math.floor(Math.random() * WORDS.length)]
  );

  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  // Evaluate each letter
  const evaluateGuess = (guess, solution) => {
    const result = Array(5).fill("absent");
    const remaining = solution.split("");

    // First check correct positions
    guess.split("").forEach((letter, index) => {
      if (letter === solution[index]) {
        result[index] = "correct";
        remaining[index] = null;
      }
    });

    // Then check letters in the wrong positions
    guess.split("").forEach((letter, index) => {
      if (result[index] !== "correct") {
        const foundIndex = remaining.indexOf(letter);

        if (foundIndex !== -1) {
          result[index] = "present";
          remaining[foundIndex] = null;
        }
      }
    });

    return result;
  };

  // Update virtual keyboard colors
  const updateKeyboard = (guess, solution) => {
    const results = evaluateGuess(guess, solution);

    setKeyStatuses((previous) => {
      const updated = { ...previous };

      guess.split("").forEach((letter, index) => {
        const status = results[index];
        const priority = {
          absent: 1,
          present: 2,
          correct: 3
        };

        if (
          !updated[letter] ||
          priority[status] > priority[updated[letter]]
        ) {
          updated[letter] = status;
        }
      });

      return updated;
    });
  };

  // Handle keyboard input
  const handleKeyPress = (key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    if (key === "ENTER") {
      if (currentGuess.length !== 5) {
        alert("Please enter a 5-letter word!");
        return;
      }

      const newGuesses = [...pastGuesses, currentGuess];

      setPastGuesses(newGuesses);
      updateKeyboard(currentGuess, solutionWord);

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (newGuesses.length === 6) {
        setGameStatus("LOST");
      }

      setCurrentGuess("");
      return;
    }

    if (/^[a-zA-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key.toUpperCase());
    }
  };

  // Listen for physical keyboard input
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentGuess, pastGuesses, gameStatus, solutionWord]);

  // Restart game
  const restartGame = () => {
    let newWord;

    do {
      newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    } while (newWord === solutionWord);

    setSolutionWord(newWord);
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setKeyStatuses({});
  };

  return (
    <div className="app">
      <h1>WORDLE</h1>

      <p className="subtitle">
        Guess the hidden 5-letter word!
      </p>

      <GameBoard
        guesses={pastGuesses}
        currentGuess={currentGuess}
        solution={solutionWord}
      />

      <Keyboard
        onKeyPress={handleKeyPress}
        keyStatuses={keyStatuses}
      />

      <GameModal
        gameStatus={gameStatus}
        solution={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
