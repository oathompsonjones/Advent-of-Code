// https://adventofcode.com/2026/day/3
import getInput from "../getInput.js";

/* eslint-disable max-depth */

const input = await getInput();
const grid = input.split("\n").map((line) => line.split(""));

// Part 1
let squareCount = 0;

for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row]!.length; col++) {
        // For a given tree, count how many spaces it takes to reach another tree to the right.
        if (grid[row]![col] === "#") {
            let distance = 0;

            for (let i = col + 1; i < grid[row]!.length; i++) {
                if (grid[row]![i] === "#") {
                    distance = i - col;

                    // Then check whether trees exist at these two points, distance spaces down in the grid.
                    if (grid[row + distance]?.[col] === "#" && grid[row + distance]?.[i] === "#")
                        squareCount++;
                }
            }
        }
    }
}

console.log(squareCount);

// Part 2
squareCount = 0;

// How to detect a rotated square?
// Go through each point in the grid.
// Check y squares up, x to the right.
// If that's a tree, check y squares right, x squares down.
// If that's also a tree, check x squares down, y squares left.
// If that's also a tree, check y squares left, x squares up.
// If that's also a tree, then we have a square.
// Downside: O(n^4) complexity.

for (const offset of [0, 0.5]) {
    for (let row = offset; row < grid.length; row++) {
        for (let col = offset; col < grid[0]!.length; col++) {
            for (let x = offset === 0 ? 1 : 0.5; x < grid[0]!.length; x++) {
                for (let y = offset; y < grid.length; y++) {
                    if (x === 0 && y === 0)
                        continue;

                    if (
                        grid[row - y]?.[col + x] === "#" &&
                        grid[row + x]?.[col + y] === "#" &&
                        grid[row + y]?.[col - x] === "#" &&
                        grid[row - x]?.[col - y] === "#"
                    )
                        squareCount++;
                }
            }
        }
    }
}

console.log(squareCount);
