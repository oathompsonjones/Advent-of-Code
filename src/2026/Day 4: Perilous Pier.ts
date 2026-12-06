// https://adventofcode.com/2026/day/3
import getInput from "../getInput.js";

const input = await getInput();
const barcodes = input.split("\n");

// Part 1
let sum = 0;

for (const barcode of barcodes) {
    i: for (let i = 1; i <= barcode.length; i++) {
        let pattern = barcode.slice(0, i);
        const patterns: string[] = [];

        if (pattern.includes("?")) {
            const questionMarkIndices: number[] = [];

            for (let j = 0; j < pattern.length; j++) {
                if (pattern[j] === "?")
                    questionMarkIndices.push(j);
            }

            const replacements = ["r", "g", "b", "v", "o", "y"];
            const generatePatterns = (currentPattern: string, index: number): void => {
                if (index === questionMarkIndices.length) {
                    patterns.push(currentPattern);

                    return;
                }

                for (const replacement of replacements) {
                    const newPattern = currentPattern.slice(0, questionMarkIndices[index]) + replacement +
                        currentPattern.slice(questionMarkIndices[index]! + 1);

                    generatePatterns(newPattern, index + 1);
                }
            };

            generatePatterns(pattern, 0);
        } else {
            patterns.push(pattern);
        }

        for (pattern of patterns) {
            const barcodeRegExp = new RegExp(barcode.replace(/\?/gu, "."), "u");

            if (barcodeRegExp.test(pattern.repeat(Math.ceil(barcode.length / i)).slice(0, barcode.length))) {
                sum += i;
                break i;
            }
        }
    }
}

console.log(sum);

// Part 2
const barcode = input.replace(/\n/gu, "");
const firstNonQuestionMarkIndex = barcode.indexOf(barcode.replace(/\?/gu, "")[0]!);

i: for (let i = firstNonQuestionMarkIndex + 1; i < barcode.length; i++) {
    const pattern = barcode.slice(0, i);
    const repeatedPattern = pattern.repeat(Math.ceil(barcode.length / i)).slice(0, barcode.length);

    let j: number;

    for (j = 0; j < barcode.length; j++) {
        if (barcode[j] === "?" || repeatedPattern[j] === "?" || barcode[j] === repeatedPattern[j])
            continue;
        else
            continue i;
    }

    if (j === barcode.length) {
        console.log(i);
        break;
    }
}
