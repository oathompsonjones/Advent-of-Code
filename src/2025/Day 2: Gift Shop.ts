// https://adventofcode.com/2025/day/2
import getInput from "../getInput.js";

const input = await getInput();

// Part 1
const ranges = input.split(",").map((range) => range.split("-").map(Number));
let sum = 0;

for (const range of ranges) {
    for (let i = range[0]!; i <= range[1]!; i++) {
        if (i.toString() === i.toString().substring(0, i.toString().length / 2).repeat(2))
            sum += i;
    }
}

console.log(sum);

// Part 2
sum = 0;

for (const range of ranges) {
    for (let i = range[0]!; i <= range[1]!; i++) {
        for (let j = 1; j <= i.toString().length / 2; j++) {
            if (i.toString().substring(0, j).repeat(i.toString().length / j) === i.toString()) {
                sum += i;
                break;
            }
        }
    }
}

console.log(sum);
