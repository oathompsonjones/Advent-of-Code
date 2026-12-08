// https://adventofcode.com/2026/day/7
import getInput from "../getInput.js";

const input = await getInput();

// Part 1
const instructions = input.split("\n");
const locations = new Map<string, [number, number]>();

const atRegExp = /(?<location>.+) is at (?<x>\d+),(?<y>\d+)/u;
const fromRegExp = /(?<location>.+) is (?<x>(?<sign1>\+|-)\d+),(?<y>(?<sign2>\+|-)\d+) from (?<reference>.+)/u;
const betweenRegExp = /(?<location>.+) is between (?<reference1>.+) and (?<reference2>.+)/u;

for (const instruction of instructions) {
    if (locations.has("SHOVEL"))
        break;

    if (atRegExp.test(instruction)) {
        const atMatch = atRegExp.exec(instruction);

        locations.set(atMatch!.groups!.location!, [
            parseInt(atMatch!.groups!.x!, 10),
            parseInt(atMatch!.groups!.y!, 10),
        ]);
    } else if (fromRegExp.test(instruction)) {
        const fromMatch = fromRegExp.exec(instruction);

        if (!locations.has(fromMatch!.groups!.reference!)) {
            instructions.push(instruction);
            continue;
        }

        const referenceLocation = locations.get(fromMatch!.groups!.reference!);

        locations.set(fromMatch!.groups!.location!, [
            referenceLocation![0] + parseInt(fromMatch!.groups!.x!, 10),
            referenceLocation![1] + parseInt(fromMatch!.groups!.y!, 10),
        ]);
    } else if (betweenRegExp.test(instruction)) {
        const betweenMatch = betweenRegExp.exec(instruction);

        if (!locations.has(betweenMatch!.groups!.reference1!) ||
            !locations.has(betweenMatch!.groups!.reference2!)) {
            instructions.push(instruction);
            continue;
        }

        const reference1Location = locations.get(betweenMatch!.groups!.reference1!);
        const reference2Location = locations.get(betweenMatch!.groups!.reference2!);

        locations.set(betweenMatch!.groups!.location!, [
            (reference1Location![0] + reference2Location![0]) / 2,
            (reference1Location![1] + reference2Location![1]) / 2,
        ]);
    }
}

console.log(locations.get("SHOVEL")!.join());

// Part 2
type Equation = {
    coefficients: Map<string, number>;
    position: [number, number];
};

const equations: Equation[] = [];

for (const instruction of input.split("\n")) {
    if (atRegExp.test(instruction)) {
        const atMatch = atRegExp.exec(instruction);

        equations.push({
            coefficients: new Map([[atMatch!.groups!.location!, 1]]),
            position: [parseInt(atMatch!.groups!.x!, 10), parseInt(atMatch!.groups!.y!, 10)],
        });
    } else if (fromRegExp.test(instruction)) {
        const fromMatch = fromRegExp.exec(instruction);

        equations.push({
            coefficients: new Map([[fromMatch!.groups!.location!, 1], [fromMatch!.groups!.reference!, -1]]),
            position: [parseInt(fromMatch!.groups!.x!, 10), parseInt(fromMatch!.groups!.y!, 10)],
        });
    } else if (betweenRegExp.test(instruction)) {
        const betweenMatch = betweenRegExp.exec(instruction);

        equations.push({
            coefficients: new Map([
                [betweenMatch!.groups!.location!, 2],
                [betweenMatch!.groups!.reference1!, -1],
                [betweenMatch!.groups!.reference2!, -1],
            ]),
            position: [0, 0],
        });
    }
}

const pivotRows = new Map<string, Equation>();

const addScaledEquation = (targetEquation: Equation, sourceEquation: Equation, scale: number): void => {
    for (const [location, coefficient] of sourceEquation.coefficients) {
        const newCoefficient = (targetEquation.coefficients.get(location) ?? 0) + coefficient * scale;

        if (newCoefficient === 0)
            targetEquation.coefficients.delete(location);
        else
            targetEquation.coefficients.set(location, newCoefficient);
    }

    targetEquation.position[0] += sourceEquation.position[0] * scale;
    targetEquation.position[1] += sourceEquation.position[1] * scale;
};

for (const equation of equations) {
    for (const [pivotLocation, pivotRow] of pivotRows) {
        const coefficient = equation.coefficients.get(pivotLocation);

        if (coefficient !== undefined)
            addScaledEquation(equation, pivotRow, -coefficient);
    }

    const pivotEntry = equation.coefficients.entries().next();

    if (pivotEntry.done === true)
        continue;

    const [pivotLocation, pivotCoefficient] = pivotEntry.value;

    for (const [location, coefficient] of equation.coefficients)
        equation.coefficients.set(location, coefficient / pivotCoefficient);

    equation.position[0] /= pivotCoefficient;
    equation.position[1] /= pivotCoefficient;

    for (const pivotRow of pivotRows.values()) {
        const coefficient = pivotRow.coefficients.get(pivotLocation);

        if (coefficient !== undefined)
            addScaledEquation(pivotRow, equation, -coefficient);
    }

    pivotRows.set(pivotLocation, equation);
}

console.log(pivotRows.get("X")!.position.join());
