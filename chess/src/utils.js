import { MARGIN_LEFT, MARGIN_TOP, CELL_WIDTH, board } from "./main";
import { letters, PIECES } from "./config";

function mirrorNumber(number, min, max) {
  return min + max - number;
}

function cordToPos(x, y) {
  var first = letters[x - 1];
  var second = mirrorNumber(y, 1, 8);
  return [first, second];
}

function vec2ToCord(vec2) {
  if (vec2.x >= MARGIN_LEFT && vec2.y >= MARGIN_TOP) {
    let x = Math.floor((vec2.x - MARGIN_LEFT) / CELL_WIDTH) + 1;
    let y = Math.floor((vec2.y - MARGIN_TOP) / CELL_WIDTH) + 1;

    return [x, y];
  }
  return [0, 0];
}

function isPieceWhite(pieceName) {
  console.log(pieceName);
  var bool = pieceName.startsWith("white");
  console.log(bool);
  return bool;
}

function cordToIndex(x, y) {
  return y * 8 + x - 9;
}

function indexToCord(i) {
  var x = i % 8;
  var y = Math.floor(i / 8);
  if (x <= 8 && y <= 8) {
    return [x + 1, y + 1];
  }
  return [0, 0];
}

function indexToPixelPos(i) {
  var x = indexToCord(i)[0] - 1;
  var y = indexToCord(i)[1] - 1;
  var topMargin = MARGIN_TOP + 1.2 * CELL_WIDTH * y;
  var leftMargin = MARGIN_LEFT + 1.2 * CELL_WIDTH * x;
  return [leftMargin, topMargin];
}

function indexToPiece(i) {
  return board[i];
}

function idToPiece(pieceId) {
  if (PIECES[pieceId] != null) return PIECES[pieceId];
  return 0;
}

function pieceToId(pieceName) {
  return PIECES.indexOf(pieceName);
}

export {
  vec2ToCord,
  cordToIndex,
  idToPiece,
  pieceToId,
  indexToCord,
  mirrorNumber,
  cordToPos,
  indexToPixelPos,
  isPieceWhite,
  indexToPiece,
};
