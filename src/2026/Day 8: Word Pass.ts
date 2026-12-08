// https://adventofcode.com/2026/day/8
import getInput from "../getInput.js";

const input = await getInput();

const seed = input.split("\n")[0]!.split(": ")[1]!;
let passwordStart = parseInt(input.split("\n")[1]!.split(": ")[1]!, 10);
const passwordLength = parseInt(input.split("\n")[2]!.split(": ")[1]!, 10);

// Part 1
let password = seed;
let i: number;

for (i = 1; password.length < passwordLength + passwordStart; i++) {
    password += password.repeat(2).slice(i - 1, i + i - 1).split("")
        .reverse()
        .join("");
}

console.log(password.slice(passwordStart - 1, passwordStart + passwordLength - 1));

// Part 2
passwordStart += 100000000000000;
password = Array.from({ length: passwordLength }, (_, offset) => {
    let pos = passwordStart - 1 + offset;

    while (pos >= seed.length) {
        const block = Math.floor((Math.sqrt(8 * (pos - seed.length) + 1) + 1) / 2);

        pos = 2 * block - 2 - pos + seed.length + block * (block - 1) / 2;
    }

    return seed[pos]!;
}).join("");

console.log(password);
