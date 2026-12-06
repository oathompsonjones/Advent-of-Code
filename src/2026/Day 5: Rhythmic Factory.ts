// https://adventofcode.com/2026/day/3
import getInput from "../getInput.js";

const input = await getInput();

// Input = "[9] [*9] [/2] [1->9] [oct] [bksp]";
const buttons = input.split(" ").map((button) => button.slice(1, -1));

// Console.log(buttons);

// Part 1
const numbers = new Set<number>([0]);

for (const button1 of buttons) {
    let num = 0;
    // Const lastNum = num;

    if (!isNaN(Number(button1)))
        num = Number(button1);
    else if (button1.startsWith("0->"))
        num = Number(button1.slice(3));

    // Console.log(lastNum, button1, num);
    numbers.add(num);

    for (const button2 of buttons) {
        let num2 = num;
        // Const lastNum2 = num2;

        if (!isNaN(Number(num.toString() + button2)))
            num2 = Number(num.toString() + button2);
        else if (button2.startsWith("*"))
            num2 = num * Number(button2.slice(1));
        else if (button2.startsWith("/"))
            num2 = Math.floor(num / Number(button2.slice(1)));
        else if (button2.includes("->"))
            num2 = Number(num2.toString().replaceAll(button2.split("->")[0]!, button2.split("->")[1]!));
        else if (button2 === "oct")
            num2 = Number(num2.toString(8));
        else if (button2 === "bksp")
            num2 = Number(num2.toString().slice(0, -1));

        // Console.log(lastNum2, button2, num2);
        numbers.add(num2);

        for (const button3 of buttons) {
            let num3 = num2;
            // Const lastNum3 = num3;

            if (!isNaN(Number(num2.toString() + button3)))
                num3 = Number(num2.toString() + button3);
            else if (button3.startsWith("*"))
                num3 = num2 * Number(button3.slice(1));
            else if (button3.startsWith("/"))
                num3 = Math.floor(num2 / Number(button3.slice(1)));
            else if (button3.includes("->"))
                num3 = Number(num3.toString().replaceAll(button3.split("->")[0]!, button3.split("->")[1]!));
            else if (button3 === "oct")
                num3 = Number(num3.toString(8));
            else if (button3 === "bksp")
                num3 = Number(num3.toString().slice(0, -1));

            // Console.log(lastNum3, button3, num3);
            numbers.add(num3);
        }
    }
}

// Console.log(numbers);

const sum = Array.from(numbers).reduce((acc, num) => acc + num, 0);

console.log(sum);

// Part 2
