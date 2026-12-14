import kaboom from "kaboom";
import {
  MARGIN_LEFT,
  MARGIN_TOP,
  CELL_WIDTH,
  SCALE,
  BOARD_COLOR,
  board,
} from "./main";
import {
  BLACK_PIECE_CORDS,
  WHITE_PIECE_CORDS,
  PIECE_DIFF,
  PIECE_WIDTH,
} from "./config";
import { indexToPixelPos, isPieceWhite } from "./utils";

function loadSprites() {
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
    whiteKnight: {
      x: PIECE_DIFF * 1,
      y: PIECE_DIFF * 0,
      width: PIECE_WIDTH,
      height: PIECE_WIDTH,
    },
    blackKnight: {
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
}

function drawBoardColorUI(x) {
  add([
    rect(64, 64),
    pos(64, 64),
    color(x[0], x[1], x[2]),
    area(),
    "boardColorUI",
  ]);
}

function drawIndexes() {
  for (let i = 0; i < 64; i++) {
    var x = MARGIN_LEFT + (i % 8) * CELL_WIDTH + 0.1 * CELL_WIDTH;
    var y = MARGIN_TOP + Math.floor(i / 8) * CELL_WIDTH + 0.05 * CELL_WIDTH;

    add([
      pos(x, y),
      text(i + 1, {
        size: 6 * SCALE,
        font: "sans-serif",
      }),
      z(999),
      color(0, 0, 0),
    ]);
  }
}

function drawPieces() {
  for (let i = 0; i < 64; i++) {
    var pieceName = board[i][1];
    if (!pieceName) continue;
    var pieceMarginL = MARGIN_LEFT + (i % 8) * CELL_WIDTH + 0.15 * CELL_WIDTH;
    var pieceMarginT =
      MARGIN_TOP + Math.floor(i / 8) * CELL_WIDTH + 0.1 * CELL_WIDTH;
    var pieceColor = isPieceWhite(pieceName) ? "whitePiece" : "blackPiece";
    add([
      sprite(pieceName),
      pos(pieceMarginL, pieceMarginT),
      scale(SCALE),
      area(),
      pieceColor,
      z(20),
    ]);
  }
}

function drawBoard() {
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 8; y++) {
      (x + y) % 2 == 0
        ? add([
            rect(CELL_WIDTH, CELL_WIDTH),
            pos(MARGIN_LEFT + x * CELL_WIDTH, MARGIN_TOP + y * CELL_WIDTH),
            color(BOARD_COLOR[0], BOARD_COLOR[1], BOARD_COLOR[2]),
            z(0),
          ])
        : add([
            rect(CELL_WIDTH, CELL_WIDTH),
            pos(MARGIN_LEFT + x * CELL_WIDTH, MARGIN_TOP + y * CELL_WIDTH),
            color(255, 255, 255),
            z(0),
          ]);
    }
  }
}

function initDrawPieces() {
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
      z(20),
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
      z(20),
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
      z(20),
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
      z(20),
    ]);
  }
}

function initDraw() {
  drawBoard();
  initDrawPieces();
}

export {
  initDraw,
  loadSprites,
  drawBoard,
  drawBoardColorUI,
  drawPieces,
  drawIndexes,
};
