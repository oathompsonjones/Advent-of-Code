// https://adventofcode.com/2026/day/2
import getInput from "../getInput.js";

const input = (await getInput()).split("");
const waypoints = "roygbv";

// Part 1
let position = 0;

for (const waypoint of input) {
    const shiftedPosition = position % waypoints.length;
    const targetIndex = waypoints.indexOf(waypoint);
    let distance = targetIndex - shiftedPosition;

    if (distance <= 0)
        distance += 6;

    position += distance;
}

console.log(position);

// Part 2
const rearrangedInput = ["r"];

while (input.length > 0) {
    const lastWaypoint = rearrangedInput.at(-1)!;
    const waypointPriority = waypoints
        .slice(waypoints.indexOf(lastWaypoint) + 1)
        .concat(waypoints.slice(0, waypoints.indexOf(lastWaypoint) + 1))
        .split("")
        .reverse()
        .join("");

    for (const waypoint of waypointPriority) {
        if (input.includes(waypoint)) {
            rearrangedInput.push(waypoint);
            input.splice(input.indexOf(waypoint), 1);
            break;
        }
    }
}

rearrangedInput.shift();

position = 0;

for (const waypoint of rearrangedInput) {
    const shiftedPosition = position % waypoints.length;
    const targetIndex = waypoints.indexOf(waypoint);
    let distance = targetIndex - shiftedPosition;

    if (distance <= 0)
        distance += 6;

    position += distance;
}

console.log(position);
