// https://adventofcode.com/2026/day/1
import getInput from "../getInput.js";

const input = (await getInput()).split("\n").map(Number);

// Part 1
const counts: Record<number, number> = {};

for (const num of input)
    counts[num] = (counts[num] ?? 0) + 1;

const topThree = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([num]) => Number(num));
const topProduct = topThree.reduce((acc, num) => acc * num, 1);

console.log(topProduct);

// Part 2
const bottomThree = Object.entries(counts)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .map(([num]) => Number(num));
const bottomProduct = bottomThree.reduce((acc, num) => acc * num, 1);

console.log(bottomProduct);
