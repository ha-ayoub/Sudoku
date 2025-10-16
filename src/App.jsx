import { useEffect, useState } from "react";
import GridGame from "./components/GridGame";
import Controls from "./components/Controls";
import Status from "./components/Status";
import { fetchSudoku } from "./utils/fetch-sudoku";
import Signature from "./components/Signature";
import { GRID_SIZE, MESSAGES, TOTAL_CELLS } from "./utils/constants";

export default function App() {
  const [board, setBoard] = useState(
    Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(null)));

  const [puzzle, setPuzzle] = useState(
    Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(null)));

  const [solution, setSolution] = useState(
    Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(null)));


  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSudoku({
      setError,
      setStatus,
      setPuzzle,
      setSolution,
      setBoard,
      setSelected,
    });
  }, [])

  const [greenCount, setGreenCount] = useState(0);
  const [selected, setSelected] = useState(null);
  const [animationInterval, setAnimationInterval] = useState(null);


  function handleInput(rowIndex, cellIndex, value) {
    if (value === "" || (value >= 1 && value <= 9)) {
      setBoard((prev) => prev.map(
        (row, r) =>
          row.map((cell, c) => {
            if (r === rowIndex && c === cellIndex) {
              return value ? parseInt(value) : null;
            }
            return cell;
          })
      ))
    }
  }

  function handleCheck() {
    if (animationInterval) clearInterval(animationInterval);

    const flatBoard = board.flat();

    if (flatBoard.some(cell => cell === null)) {
      setStatus(`${MESSAGES.FILL_ALL_CELLS}`);
      return;
    }

    const flatSolution = solution.flat();

    if (flatBoard.every((cell, i) => cell === flatSolution[i])) {
      setStatus(`${MESSAGES.CORRECT}`);

      let count = 0;
      const totalCells = TOTAL_CELLS;

      const interval = setInterval(() => {
        count++;
        setGreenCount(count);
        if (count === totalCells) {
          clearInterval(interval);
          setAnimationInterval(null);
        }
      }, 30);
      setAnimationInterval(interval);
    } else {
      setStatus(`${MESSAGES.INCORRECT}`);
      setGreenCount(0);
    }
  }

  function handleReset() {
    setBoard(puzzle.map((row) => [...row]));
    setStatus('');
    setSelected(null);
    setGreenCount(0);
  }

  function handleNewPuzzle() {
    setGreenCount(0);
    fetchSudoku({
      setError,
      setStatus,
      setPuzzle,
      setSolution,
      setBoard,
      setSelected,
    });
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  return (
    <div className="containerApp">
      <Status status={status} />
      <h1>Sudoku</h1>
      <GridGame
        board={board}
        puzzle={puzzle}
        selected={selected}
        setSelected={setSelected}
        handleInput={handleInput}
        greenCount={greenCount}
      />
      <Controls
        handleCheck={handleCheck}
        handleReset={handleReset}
        handleNewPuzzle={handleNewPuzzle}
      />
      <Signature/>
    </div>
  )
}