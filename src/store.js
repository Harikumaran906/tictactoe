import { createStore } from "redux";

const emptyBoard = Array(9).fill("");

const initialState = {
  board: emptyBoard,
  currentPlayer: "X",
  status: "Game on",  
  winner: "",
  isGameOver: false
};

function checkWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return "";
}

function isTie(board) {
  return board.every((cell) => cell !== "");
}


const PLAY_MOVE = "PLAY_MOVE";
const RESET_GAME = "RESET_GAME";


function gameReducer(state = initialState, action) {
  switch (action.type) {
    case PLAY_MOVE: {
      const index = action.payload;

      
      if (state.isGameOver) return state;
      if (state.board[index] !== "") return state;

      const newBoard = [...state.board];
      newBoard[index] = state.currentPlayer;

 
      const win = checkWinner(newBoard);
      if (win) {
        return {
          ...state,
          board: newBoard,
          winner: win,
          isGameOver: true,
          status: `${win} won!!`
        };
      }

      if (isTie(newBoard)) {
        return {
          ...state,
          board: newBoard,
          winner: "",
          isGameOver: true,
          status: "It's a tie..."
        };
      }

      const nextPlayer = state.currentPlayer === "X" ? "O" : "X";

      return {
        ...state,
        board: newBoard,
        currentPlayer: nextPlayer,
        status: `Your turn: ${nextPlayer}`
      };
    }

    case RESET_GAME: {
      return {
        ...initialState,
        board: [...emptyBoard],
        currentPlayer: "X",
        status: "Game on"
      };
    }

    default:
      return state;
  }
}

export const store = createStore(gameReducer);

export const playMove = (index) => ({ type: PLAY_MOVE, payload: index });
export const resetGame = () => ({ type: RESET_GAME });
