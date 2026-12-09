// https://adventofcode.com/2026/day/9
import getInput from "../getInput.js";

let input = await getInput();

// input = `...#..
// ......
// F...F.
// L..7..
// ......
// ...#..`;
// input = `F-7
// |#|
// L-J`;
// input = `..........
// .|.F..|...
// ..|....-..
// ...L.F-..J
// L...#...-.
// .....-...|
// ..7#L..|..
// |.........
// ..||..-.-.
// ..........`;

const grid = input.split("\n").map((row) => row.split(""));

// Part 1

const hasDamagedTraces = (): boolean => grid.some((row) => row.some((cell) => cell === "."));
const cellAbove = (x: number, y: number): string | undefined => grid[y - 1]?.[x];
const cellBelow = (x: number, y: number): string | undefined => grid[y + 1]?.[x];
const cellLeft = (x: number, y: number): string | undefined => grid[y]?.[x - 1];
const cellRight = (x: number, y: number): string | undefined => grid[y]?.[x + 1];
const hasLeftConnection = (cellLeft: string | undefined): boolean => cellLeft === "-" ||
    cellLeft === "F" ||
    cellLeft === "L";
const hasRightConnection = (cellRight: string | undefined): boolean => cellRight === "-" ||
    cellRight === "7" ||
    cellRight === "J";
const hasAboveConnection = (cellAbove: string | undefined): boolean => cellAbove === "|" ||
    cellAbove === "F" ||
    cellAbove === "7";
const hasBelowConnection = (cellBelow: string | undefined): boolean => cellBelow === "|" ||
    cellBelow === "L" ||
    cellBelow === "J";
const isBlockedLeft = (cellLeft: string | undefined): boolean => cellLeft === "#" ||
    cellLeft === undefined ||
    cellLeft === "|" ||
    cellLeft === "7" ||
    cellLeft === "J";
const isBlockedRight = (cellRight: string | undefined): boolean => cellRight === "#" ||
    cellRight === undefined ||
    cellRight === "|" ||
    cellRight === "F" ||
    cellRight === "L";
const isBlockedAbove = (cellAbove: string | undefined): boolean => cellAbove === "#" ||
    cellAbove === undefined ||
    cellAbove === "-" ||
    cellAbove === "L" ||
    cellAbove === "J";
const isBlockedBelow = (cellBelow: string | undefined): boolean => cellBelow === "#" ||
    cellBelow === undefined ||
    cellBelow === "-" ||
    cellBelow === "F" ||
    cellBelow === "7";

let lastGrid = grid.map((row) => row.join("")).join("\n");
let unchangedLoopsCount = 0;

for (let i = 0; hasDamagedTraces(); i++) {
    if (i >= grid.length * grid[0]!.length)
        i = 0;

    const x = i % grid[0]!.length;
    const y = Math.floor(i / grid[0]!.length);

    if (grid[y]![x] === ".") {
        const above = cellAbove(x, y);
        const below = cellBelow(x, y);
        const left = cellLeft(x, y);
        const right = cellRight(x, y);

        if (isBlockedAbove(above) && isBlockedLeft(left))
            grid[y]![x] = "F";
        else if (isBlockedAbove(above) && isBlockedRight(right))
            grid[y]![x] = "7";
        else if (isBlockedBelow(below) && isBlockedLeft(left))
            grid[y]![x] = "L";
        else if (isBlockedBelow(below) && isBlockedRight(right))
            grid[y]![x] = "J";
        else if (isBlockedAbove(above) && isBlockedBelow(below))
            grid[y]![x] = "-";
        else if (isBlockedLeft(left) && isBlockedRight(right))
            grid[y]![x] = "|";
        else if (hasLeftConnection(left) && hasRightConnection(right))
            grid[y]![x] = "-";
        else if (hasAboveConnection(above) && hasBelowConnection(below))
            grid[y]![x] = "|";
        else if (hasLeftConnection(left) && hasAboveConnection(above))
            grid[y]![x] = "J";
        else if (hasRightConnection(right) && hasAboveConnection(above))
            grid[y]![x] = "L";
        else if (hasLeftConnection(left) && hasBelowConnection(below))
            grid[y]![x] = "7";
        else if (hasRightConnection(right) && hasBelowConnection(below))
            grid[y]![x] = "F";
    }
    
    const gridHasChanged = lastGrid !== grid.map((row) => row.join("")).join("\n");
    
    if (gridHasChanged)
        unchangedLoopsCount = 0;
    else if (i === 0)
        unchangedLoopsCount++;

    if (unchangedLoopsCount > 1)
        break;

    lastGrid = grid.map((row) => row.join("")).join("\n");
}

console.log(grid.map((row) => row.join("")).join("\n"));

let timer = 0;

for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i]!.length; j++) {
        const thisTimer = { "|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13 }[grid[i]![j]!] ?? 0;
        const multiplier = 1 + i + 1000 * j;

        timer += thisTimer * multiplier;
    }
}

console.log(timer);

// Part 2
