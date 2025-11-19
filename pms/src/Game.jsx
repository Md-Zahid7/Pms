import React, { useState, useEffect } from "react";
import "./index.css";

function Game() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winnerInfo, setWinnerInfo] = useState(null);
  const [scores, setScores] = useState({ X: 0, O: 0, ties: 0 });
  const [aiOn, setAiOn] = useState(false);
  const [aiPlayer, setAiPlayer] = useState("O");

  useEffect(() => {
    const info = calculateWinner(board);
    setWinnerInfo(info);
  }, [board]);

  function calculateWinner(board) {
    const LINES = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const [a, b, c] of LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], line: [a, b, c] };
      }
    }
    if (board.every(Boolean)) return { winner: null, line: [] };
    return null;
  }

  function handleMove(i) {
    if (board[i] || winnerInfo) return;
    const newBoard = board.slice();
    newBoard[i] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);

    const info = calculateWinner(newBoard);
    if (info) {
      if (info.winner === "X") setScores((s) => ({ ...s, X: s.X + 1 }));
      else if (info.winner === "O") setScores((s) => ({ ...s, O: s.O + 1 }));
      else setScores((s) => ({ ...s, ties: s.ties + 1 }));
    }
  }

  function resetBoard() {
    setBoard(Array(9).fill(null));
    setWinnerInfo(null);
    setXIsNext(true);
  }

  function newGame() {
    resetBoard();
    setScores({ X: 0, O: 0, ties: 0 });
  }

  return (
    <div className="game-container">
      <div className="game-card">

        <h1 className="title">Tic Tac Toe</h1>

        <div className="status-row">
          <div className="status">
            {winnerInfo
              ? winnerInfo.winner
                ? `Winner: ${winnerInfo.winner}`
                : "Draw"
              : `Next: ${xIsNext ? "X" : "O"}`}
          </div>

          <div className="ai-controls">
            <label>AI</label>
            <input type="checkbox" checked={aiOn} onChange={(e) => setAiOn(e.target.checked)} />
            <select value={aiPlayer} onChange={(e) => setAiPlayer(e.target.value)}>
              <option value="O">AI: O</option>
              <option value="X">AI: X</option>
            </select>
          </div>
        </div>

        <div className="board">
          {board.map((cell, i) => {
            const highlight = winnerInfo?.line?.includes(i) ? "highlight" : "";
            return (
              <button key={i} className={`cell ${highlight}`} onClick={() => handleMove(i)}>
                {cell}
              </button>
            );
          })}
        </div>

        <div className="buttons-row">
          <button className="btn reset" onClick={resetBoard}>Reset</button>
          <button className="btn newgame" onClick={newGame}>New Game</button>
        </div>

      </div>

      <div className="score-card">
        <h2>Scores</h2>
        <div className="scores-grid">
          <div className="score-box">
            <div>X</div>
            <span>{scores.X}</span>
          </div>
          <div className="score-box">
            <div>O</div>
            <span>{scores.O}</span>
          </div>
          <div className="score-box">
            <div>Ties</div>
            <span>{scores.ties}</span>
          </div>
        </div>

        <p className="tip">Tip: Click squares to play.</p>
      </div>
    </div>
  );
}

export default Game;
