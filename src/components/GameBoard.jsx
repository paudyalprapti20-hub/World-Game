
import Row from "./Row";

function GameBoard({ guesses, currentGuess, solution }) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }, (_, index) => {
        const isSubmitted = index < guesses.length;

        const guess = isSubmitted
          ? guesses[index]
          : index === guesses.length
          ? currentGuess
          : "";

        return (
          <Row
            key={index}
            guess={guess}
            solution={solution}
            isSubmitted={isSubmitted}
          />
        );
      })}
    </div>
  );
}

export default GameBoard;
