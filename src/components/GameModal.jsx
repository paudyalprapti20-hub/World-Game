
function GameModal({ gameStatus, solution, onRestart }) {
  if (gameStatus === "IN_PROGRESS") {
    return null;
  }

  const hasWon = gameStatus === "WON";

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{hasWon ? "🎉 Congratulations!" : "Game Over!"}</h2>

        <p>
          {hasWon
            ? "You guessed the correct word!"
            : "Better luck next time!"}
        </p>

        <p>
          The correct word was: <strong>{solution}</strong>
        </p>

        <button onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default GameModal;
