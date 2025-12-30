import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { playMove, resetGame } from "./store.js";

export default function App() {
  const dispatch = useDispatch();
  const board = useSelector((state) => state.board);
  const currentPlayer = useSelector((state) => state.currentPlayer);
  const status = useSelector((state) => state.status);
  const isGameOver = useSelector((state) => state.isGameOver);

  function handleCellClick(index) {
    dispatch(playMove(index));
  }

  function handleReset() {
    dispatch(resetGame());
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Tic Tac Toe</h1>

        <p className="status">{status}</p>

        {!isGameOver && (
          <p className="turn">
            Current player: <span className="player">{currentPlayer}</span>
          </p>
        )}

        <div className="board">
          {board.map((cell, index) => (
            <button
              key={index}
              className="cell"
              onClick={() => handleCellClick(index)}
              disabled={cell !== "" || isGameOver}
              aria-label={`cell ${index + 1}`}
            >
              <span className={cell === "X" ? "x" : cell === "O" ? "o" : ""}>
                {cell}
              </span>

            </button>
          ))}


          
        </div>

        <button className="reset" onClick={handleReset}>
          Reset Game
        </button>

        <p className="hint">
          Tip: Click empty boxes only.
        </p>
      </div>
    </div>
  );
}
