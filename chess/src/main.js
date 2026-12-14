import kaboom from "kaboom";
import {
  vec2ToCord,
  cordToIndex,
  idToPiece,
  pieceToId,
  indexToCord,
  cordToPos,
  indexToPiece,
  indexToPixelPos,
} from "./utils";
import {
  initDraw,
  loadSprites,
  drawBoard,
  drawBoardColorUI,
  drawPieces,
  drawIndexes,
} from "./draw";
import {
  BLACK_PIECE_CORDS,
  WHITE_PIECE_CORDS,
  PIECES,
  letters,
  PIECE_DIFF,
  PIECE_WIDTH,
} from "./config";

kaboom();

let CELL_WIDTH;

// const MARGIN_LEFT = 863;
let MARGIN_LEFT;
// const MARGIN_TOP = 256;

let uniquePieces = 0;

let MARGIN_TOP;

let SCALE;

let BOARD_COLOR = [105, 146, 62];

let board = new Array(64).fill([null, null]);

let isHovering = false;

let HoveredIndex = 0;

function calculateProportions() {
  MARGIN_LEFT = Math.round((screen.availWidth * 647) / 1920);
  // MARGIN_TOP = (screen.availWidth * 256) / 1440

  MARGIN_TOP = 100;
  CELL_WIDTH = Math.round((screen.availWidth * 80) / 1920);
  SCALE = (screen.availWidth * 4) / 1920;
}

function setPiece(index, pieceName) {
  var uniqueId = uniquePieces + 1;
  var i = index - 1;
  uniquePieces += 1;
  board[i] = [uniqueId, pieceName];
}

async function readJson(path) {
  const response = await fetch(path);
  const data = await response.json();
  return data.pieces;
}

loadSprites();

function setupBoard() {
  const pieces = readJson("./board.json");
  console.log(pieces);
  pieces.then(function (result) {
    for (let piece in result) {
      for (let number in result[piece]) {
        setPiece(result[piece][number], piece);
      }
    }
  });
}

// drawBoardColorUI([0, 0, 0])

onClick("boardColorUI", () => {
  if ((BOARD_COLOR = [0, 0, 0])) BOARD_COLOR = [105, 146, 62];
  else BOARD_COLOR = [0, 0, 0];
  console.log(BOARD_COLOR);
  drawBoard();
});

onHover("whitePiece", () => {
  isHovering = true;
  console.log(isHovering);
});

onHoverEnd("whitePiece", () => {
  isHovering = false;
  console.log(isHovering);
});

calculateProportions();

drawBoard();
drawIndexes();

setupBoard();
console.log(board);
setTimeout(() => {
  drawPieces();
}, 500);

onUpdate(() => {
  // #1 display proper pos (e. g a1, g5, b8)

  let x = vec2ToCord(mousePos())[0];
  let y = vec2ToCord(mousePos())[1];

  let firstPos = cordToPos(x, y)[0];
  let secondPos = cordToPos(x, y)[1];

  // console.log(x + " " + y + "-----" + firstPos + " " + secondPos);

  // #2 display boardIndex

  // let HoveredIndex = cordToIndex(x, y);
  // console.log(indexToCord(HoveredIndex));
});

export { MARGIN_LEFT, MARGIN_TOP, CELL_WIDTH, SCALE, BOARD_COLOR, board };
