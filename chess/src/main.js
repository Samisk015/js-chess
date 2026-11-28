import kaboom from "kaboom";
import { vec2ToCord, cordToIndex, idToPiece } from "./utils";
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

let MARGIN_TOP;

let SCALE;

let board = new Array(64).fill([null, null]);

let isHovering = false;

let HoveredIndex = 0;

function calculateMargin() {
  MARGIN_LEFT = (screen.availWidth * 647) / 1920;
  // MARGIN_TOP = (screen.availWidth * 256) / 1440
  MARGIN_TOP = 100;
  CELL_WIDTH = (screen.availWidth * 80) / 1920;
  SCALE = (screen.availWidth * 4) / 1920;
}

loadSpriteAtlas("./sprites/chess.png", {
  whitePawn: {
    x: PIECE_DIFF * 0,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackPawn: {
    x: PIECE_DIFF * 0,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  whiteHorse: {
    x: PIECE_DIFF * 1,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackHorse: {
    x: PIECE_DIFF * 1,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  whiteBishop: {
    x: PIECE_DIFF * 2,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackBishop: {
    x: PIECE_DIFF * 2,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  whiteRook: {
    x: PIECE_DIFF * 3,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackRook: {
    x: PIECE_DIFF * 3,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  whiteQueen: {
    x: PIECE_DIFF * 4,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackQueen: {
    x: PIECE_DIFF * 4,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  whiteKing: {
    x: PIECE_DIFF * 5,
    y: PIECE_DIFF * 0,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
  blackKing: {
    x: PIECE_DIFF * 5,
    y: PIECE_DIFF * 1,
    width: PIECE_WIDTH,
    height: PIECE_WIDTH,
  },
});

function drawBoard() {
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 8; y++) {
      add([
        rect(CELL_WIDTH, CELL_WIDTH),
        pos(MARGIN_LEFT + x * CELL_WIDTH, MARGIN_TOP + y * CELL_WIDTH),
        color(
          (x + y) % 2 === 0 ? 255 : 0,
          (x + y) % 2 === 0 ? 255 : 0,
          (x + y) % 2 === 0 ? 255 : 0,
        ),
      ]);
    }
  }
}

function drawPieces() {
  for (let i = 0; i < 8; i++) {
    const piece = add([
      sprite(BLACK_PIECE_CORDS[i]),
      pos(
        MARGIN_LEFT + i * CELL_WIDTH + 0.2 * CELL_WIDTH,
        MARGIN_TOP + 0 * CELL_WIDTH + 0.1 * CELL_WIDTH,
      ),
      scale(SCALE),
      area(),
      "blackPiece",
    ]);
  }
  for (let i = 0; i < 8; i++) {
    const piece = add([
      sprite("blackPawn"),
      pos(
        MARGIN_LEFT + i * CELL_WIDTH + 0.1 * CELL_WIDTH,
        MARGIN_TOP + 1 * CELL_WIDTH + 0.1 * CELL_WIDTH,
      ),
      scale(SCALE),
      area(),
      "blackPiece",
    ]);
  }
  for (let i = 0; i < 8; i++) {
    const piece = add([
      sprite("whitePawn"),
      pos(
        MARGIN_LEFT + i * CELL_WIDTH + 0.1 * CELL_WIDTH,
        MARGIN_TOP + 6 * CELL_WIDTH + 0.1 * CELL_WIDTH,
      ),
      scale(SCALE),
      area(),
      "whitePiece",
    ]);
  }
  for (let i = 0; i < 8; i++) {
    const piece = add([
      sprite(WHITE_PIECE_CORDS[i]),
      pos(
        MARGIN_LEFT + i * CELL_WIDTH + 0.2 * CELL_WIDTH,
        MARGIN_TOP + 7 * CELL_WIDTH + 0.1 * CELL_WIDTH,
      ),
      scale(SCALE),
      area(),
      "whitePiece",
    ]);
  }
}
// abc
onHover("whitePiece", () => {
  isHovering = true;
  console.log(isHovering);
});

onHoverEnd("whitePiece", () => {
  isHovering = false;
  console.log(isHovering);
});

calculateMargin();

drawBoard();
drawPieces();

onUpdate(() => {
  // let x = vec2ToCord(mousePos())[0];
  // let y = vec2ToCord(mousePos())[1];
  // let properPos = cordToProperPos(x, y)
  // console.log(properPos);

  let x = vec2ToCord(mousePos())[0];
  let y = vec2ToCord(mousePos())[1];
  let i = cordToIndex(x, y);
  HoveredIndex = i;
  // console.log(HoveredIndex);
});

export { MARGIN_LEFT, MARGIN_TOP, CELL_WIDTH, SCALE };
