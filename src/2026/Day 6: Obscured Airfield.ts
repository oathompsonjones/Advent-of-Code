// https://adventofcode.com/2026/day/6
import getInput from "../getInput.js";

let input = await getInput();
input = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

// 01--02--03--04--05
// |   |   |   |   |
// 06--07--08--09--10
// |   |   |   |   |
// 11--12--13--14--15
// |   |   |   |   |
// 16--17--18--19--20
// |   |   |   |   |
// 21--22--23--24--25

input = `1-2,6
2-1,3,7
3-2,4,8
4-3,5,9
5-4,10
6-1,7,11
7-2,6,8,12
8-3,7,9,13
9-4,8,10,14
10-5,9,15
11-6,12,16
12-7,11,13,17
13-8,12,14,18
14-9,13,15,19
15-10,14,20
16-11,17,21
17-12,16,18,22
18-13,17,19,23
19-14,18,20,24
20-15,19,25
21-16,22
22-17,21,23
23-18,22,24
24-19,23,25
25-20,24`;

// Part 1
const connections: Record<number, Set<number>> = {};

for (const line of input.split("\n")) {
    const from = Number(line.split("-")[0]!);
    const tos = line.split("-")[1]!.split(",").map(Number);

    if (connections[from] === undefined)
        connections[from] = new Set();

    for (const to of tos) {
        connections[from]!.add(to);

        if (connections[to] === undefined)
            connections[to] = new Set();

        connections[to]!.add(from);
    }
}

console.log(connections);

// How do we know a light is exactly central?
// An edge light has 3 connections.
// A corner light has 2 connections.
// All other lights have 4 connections.

// For a 3x3 grid, the central light is trivially the only one with 4 connections.
// If we weight each light based on the sum of the connections of all the outer lights, the central light will have the highest weight.
// We can then use this to find the central light.
const weights = new Map<number, number>();

function calculateWeight(light: number): number {
    if (weights.has(light))
        return weights.get(light)!;

    // Handle edges and corners
    if (connections[light]!.size <= 3)
        return 1;

    console.log(weights, light);
    // console.log(connections[light]);
    // console.log([...connections[light] ?? []].map((con) => calculateWeight(con)));
    
    const weight = [...connections[light] ?? []].reduce((acc, conn) => acc + calculateWeight(conn), 0);
    weights.set(light, weight);
    return weight;
}

for (const light of Object.keys(connections).map(Number))
    weights.set(light, calculateWeight(light));

console.log(weights);
const central = Array.from(weights.entries()).reduce((acc, [light, weight]) => weight > acc[1] ? [light, weight] : acc, [0, 0]);
console.log(central[0]);

// Part 2
