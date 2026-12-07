// https://adventofcode.com/2026/day/5
import getInput from "../getInput.js";

const input = await getInput();
const buttons = input.split(" ").map((button) => button.slice(1, -1));

// Part 1
const numbers = new Set<number>([0]);

const applyButton = (num: number, button: string): number => {
    if (!isNaN(Number(num.toString() + button)))
        return Number(num.toString() + button);

    if (button.startsWith("*"))
        return num * Number(button.slice(1));

    if (button.startsWith("/"))
        return Math.floor(num / Number(button.slice(1)));

    if (button.includes("->"))
        return Number(num.toString().replaceAll(button.split("->")[0]!, button.split("->")[1]!));

    if (button === "oct")
        return Number(num.toString(8));

    if (button === "bksp")
        return Number(num.toString().slice(0, -1));

    return num;
};

for (let button of buttons) {
    const num = applyButton(0, button);

    numbers.add(num);

    for (button of buttons) {
        const num2 = applyButton(num, button);

        numbers.add(num2);

        for (button of buttons)
            numbers.add(applyButton(num2, button));
    }
}

console.log(Array.from(numbers).reduce((acc, num) => acc + num, 0));

// Part 2

const restrictedApplyButton = (num: number, button: string): number => {
    const newNumber = applyButton(num, button);

    return newNumber > 9999 ? num : newNumber;
};

numbers.clear();
numbers.add(0);

const queue = [0];

// eslint-disable-next-line  @typescript-eslint/prefer-for-of
for (let index = 0; index < queue.length; index++) {
    for (const button of buttons) {
        const newNumber = restrictedApplyButton(queue[index]!, button);

        if (!numbers.has(newNumber))
            queue.push(newNumber);

        numbers.add(newNumber);
    }
}

console.log(Array.from(numbers).reduce((acc, num) => acc + num, 0));
