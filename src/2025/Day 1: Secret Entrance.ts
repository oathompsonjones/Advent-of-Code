// https://adventofcode.com/2025/day/1
import getInput from "../getInput.js";

const input = await getInput();

// Part 1
let pointer = 50;
let zeroCount = 0;

for (const line of input.split("\n")) {
    const [turn] = line;
    const dist = parseInt(line.slice(1), 10);

    if (turn === "L")
        pointer -= dist;
    else
        pointer += dist;

    while (pointer < 0 || pointer >= 100)
        pointer = (pointer + 100) % 100;

    if (pointer === 0)
        zeroCount++;
}

console.log(zeroCount);

// Part 2
pointer = 50;
zeroCount = 0;

for (const line of input.split("\n")) {
    const [turn] = line;
    let dist = parseInt(line.slice(1), 10);

    while (dist-- > 0) {
        if (turn === "L")
            pointer--;
        else
            pointer++;

        if (pointer % 100 === 0)
            zeroCount++;
    }
}

console.log(zeroCount);
