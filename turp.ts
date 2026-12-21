// tuple
const cell: [number, number] = [1, 2];

// tuple with named elements
type Coordinate = [row: number, col: number];
const pos: Coordinate = [3, 4];

// for BFS, we can define a tuple type that includes the row, column, and distance
type BFSEntry = [row: number, col: number, distance: number];
const bfsEntry: BFSEntry = [5, 6, 10];
