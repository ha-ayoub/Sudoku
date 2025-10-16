import { useEffect, useState } from "react";
import GridGame from "./components/GridGame";
import Controls from "./components/Controls";
import Status from "./components/Status";
import { fetchSudoku } from "./fetch-sudoku";

export default function App() {
  const [board, setBoard] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)));

  const [puzzle, setPuzzle] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)));

  const [solution, setSolution] = useState(
    Array(9)
      .fill(null)
      .map(() => Array(9).fill(null)));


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
        setStatus('Please fill all cells first.');
        return;
    }

    const flatSolution = solution.flat();

    if (flatBoard.every((cell, i) => cell === flatSolution[i])) {
      setStatus('Correct!');

      let count = 0;
      const totalCells = 81;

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
      setStatus('Incorrect, try again.');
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

  if(error){
    return <div className="error">{error}</div>
  }

  return (
    <div className="containerApp">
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
      <Status status={status} />
    </div>
  )
}