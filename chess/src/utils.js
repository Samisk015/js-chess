import { MARGIN_LEFT, MARGIN_TOP, CELL_WIDTH } from "./main";

function vec2ToCord(vec2) {
  if (vec2.x >= MARGIN_LEFT && vec2.y >= MARGIN_TOP) {
    let x = Math.floor((vec2.x - MARGIN_LEFT) / CELL_WIDTH) + 1;
    let y = Math.floor((vec2.y - MARGIN_TOP) / CELL_WIDTH) + 1;

    return [x, y];
  }
  return [0, 0];
}

function cordToIndex(x, y) {
  return y * 8 + x - 9;
}

function idToPiece(pieceId) {
  if (PIECES[i] != null) return PIECES[i];

  return 0;
}

function pieceToId(pieceName) {
  return PIECES.indexOf(pieceName);
}

export { vec2ToCord, cordToIndex, idToPiece };
