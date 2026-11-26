
import Tile from "./Tile";

function Row({ guess, solution, isSubmitted }) {
  const letters = Array.from({ length: 5 }, (_, i) => guess[i] || "");

  const getStatus = (letter, index) => {
    if (!isSubmitted || !solution) return "";

    if (solution[index] === letter) return "correct";

    if (solution.includes(letter)) return "present";

    return "absent";
  };

  return (
    <div className="row">
      {letters.map((letter, index) => (
        <Tile
          key={index}
          letter={letter}
          status={getStatus(letter, index)}
        />
      ))}
    </div>
  );
}

export default Row;
