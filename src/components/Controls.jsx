export default function Controls({handleCheck, handleReset, handleNewPuzzle}) {
  return (
    <div className="container_controls">
      <button onClick={()=>handleCheck()}> Check </button>
      <button onClick={()=>handleReset()}> Reset </button>
      <button onClick={()=>handleNewPuzzle()}> New Puzzle </button>
    </div>
  )
}