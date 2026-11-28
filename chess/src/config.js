const PIECE_DIFF = 18;
const PIECE_WIDTH = 17;

const letters = ["a", "b", "c", "d", "e", "f", "g", "h"];

const PIECES = [
  "whitePawn",
  "blackPawn",
  "whiteHorse",
  "blackHorse",
  "whiteBishop",
  "blackBishop",
  "whiteRook",
  "blackRook",
  "whiteQueen",
  "blackQueen",
  "whiteKing",
  "blackKing",
];

const BLACK_PIECE_CORDS = [
  "blackRook",
  "blackHorse",
  "blackBishop",
  "blackQueen",
  "blackKing",
  "blackBishop",
  "blackHorse",
  "blackRook",
];

const WHITE_PIECE_CORDS = [
  "whiteRook",
  "whiteHorse",
  "whiteBishop",
  "whiteQueen",
  "whiteKing",
  "whiteBishop",
  "whiteHorse",
  "whiteRook",
  "whitePawn",
  "whitePawn",
  "whitePawn",
  "whitePawn",
  "whitePawn",
  "whitePawn",
  "whitePawn",
  "whitePawn",
];

export {
  letters,
  PIECES,
  BLACK_PIECE_CORDS,
  WHITE_PIECE_CORDS,
  PIECE_DIFF,
  PIECE_WIDTH,
};
