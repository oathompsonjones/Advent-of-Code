// https://adventofcode.com/2026/day/6
import getInput from "../getInput.js";

const input = await getInput();

// Part 1
const connections: Record<number, Set<number>> = {};

for (const line of input.split("\n")) {
    const from = Number(line.split("-")[0]!);
    const tos = line.split("-")[1]!.split(",").map(Number);

    for (const to of tos) {
        (connections[from] ??= new Set()).add(to);
        (connections[to] ??= new Set()).add(from);
    }
}

const distances = new Map<number, number>();

// Prepopulate the edges and corners with 0 distance.
const queue = Object.keys(connections)
    .map(Number)
    .filter((light) => connections[light]!.size < 4);

for (const light of queue)
    distances.set(light, 0);

// BFS
for (const light of queue) {
    const distance = distances.get(light)!;

    for (const neighbour of connections[light]!) {
        if (!distances.has(neighbour)) {
            distances.set(neighbour, distance + 1);
            queue.push(neighbour);
        }
    }
}

const central = Array.from(distances.entries())
    .reduce((acc, [light, dist]) => (dist > acc[1] ? [light, dist] : acc), [0, 0]);

console.log(central[0]);

// Part 2
const grid: number[][] = [];
const size = Math.sqrt(Object.keys(connections).length);

for (let i = 0; i < size; i++)
    grid.push(new Array<number>(size).fill(0));

const corners = Object.keys(connections).map(Number).filter((light) => connections[light]!.size <= 2);
const topLeft = corners[0]!;
const topLeftDistances = new Map<number, number>();

topLeftDistances.set(topLeft, 0);

const topLeftQueue = [topLeft];

for (const light of topLeftQueue) {
    const distance = topLeftDistances.get(light)!;

    for (const neighbour of connections[light]!) {
        if (!topLeftDistances.has(neighbour)) {
            topLeftDistances.set(neighbour, distance + 1);
            topLeftQueue.push(neighbour);
        }
    }
}

const otherCorners = corners.filter((light) => light !== topLeft);
const topRight = otherCorners.reduce(
    (closest, light) => (topLeftDistances.get(light)! < topLeftDistances.get(closest)! ? light : closest),
    otherCorners[0]!,
);

const topRightDistances = new Map<number, number>();

topRightDistances.set(topRight, 0);

const topRightQueue = [topRight];

for (const light of topRightQueue) {
    const distance = topRightDistances.get(light)!;

    for (const neighbour of connections[light]!) {
        if (!topRightDistances.has(neighbour)) {
            topRightDistances.set(neighbour, distance + 1);
            topRightQueue.push(neighbour);
        }
    }
}

grid[0]![0] = topLeft;
grid[0]![size - 1] = topRight;

for (const light of Object.keys(connections).map(Number)) {
    const distanceFromLeft = topLeftDistances.get(light)!;
    const distanceFromRight = topRightDistances.get(light)!;
    const x = (distanceFromLeft - distanceFromRight + size - 1) / 2;
    const y = distanceFromLeft - x;

    grid[y]![x] = light;
}

const deg90grid: number[][] = [];
const deg180grid: number[][] = [];
const deg270grid: number[][] = [];

for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
        (deg90grid[j] ??= [])[size - i - 1] = grid[i]![j]!;
        (deg180grid[size - i - 1] ??= [])[size - j - 1] = grid[i]![j]!;
        (deg270grid[size - j - 1] ??= [])[i] = grid[i]![j]!;
    }
}

const flipRows = (g: number[][]): number[][] => g.map((row) => [...row].reverse());

const rotatedGrids = [grid, deg90grid, deg180grid, deg270grid];
const flippedGrids = rotatedGrids.map(flipRows);
const allGrids = [...rotatedGrids, ...flippedGrids];

const target1 = [47, 30];
const target2 = [29, 59];
const target3 = [56, 35];
const target = 2026;

const matchingGrid = allGrids.find((g) => {
    const actual1row = g.findIndex((row) => row.includes(1));
    const actual1 = [g[actual1row]!.findIndex((cell) => cell === 1), actual1row];
    const actual2row = g.findIndex((row) => row.includes(2));
    const actual2 = [g[actual2row]!.findIndex((cell) => cell === 2), actual2row];
    const actual3row = g.findIndex((row) => row.includes(3));
    const actual3 = [g[actual3row]!.findIndex((cell) => cell === 3), actual3row];

    const actual2relativeTo1 = [actual2[0]! - actual1[0]!, actual2[1]! - actual1[1]!];
    const actual3relativeTo1 = [actual3[0]! - actual1[0]!, actual3[1]! - actual1[1]!];

    const adjustedTarget2 = [target1[0]! + actual2relativeTo1[0]!, target1[1]! + actual2relativeTo1[1]!];
    const adjustedTarget3 = [target1[0]! + actual3relativeTo1[0]!, target1[1]! + actual3relativeTo1[1]!];

    const has2 = adjustedTarget2[0] === target2[0] && adjustedTarget2[1] === target2[1];
    const has3 = adjustedTarget3[0] === target3[0] && adjustedTarget3[1] === target3[1];

    return has2 && has3;
});

const matchGridOffset = [
    target1[1]! - matchingGrid!.findIndex((row) => row.includes(1)),
    target1[0]! - matchingGrid![matchingGrid!.findIndex((row) => row.includes(1))]!.findIndex((cell) => cell === 1),
];
const matchingGridRow = matchingGrid?.findIndex((row) => row.includes(target));
const matchingGridColumn = matchingGrid![matchingGridRow!]!.findIndex((cell) => cell === target);
const adjustedTarget = [matchingGridColumn + matchGridOffset[1]!, matchingGridRow! + matchGridOffset[0]!];

console.log(adjustedTarget.join());
