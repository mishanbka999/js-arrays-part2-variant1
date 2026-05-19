const bubbleSort = require("./src/bubbleSort");

const array = [5, 3, 8, 1, 2];

console.log("ORIGINAL:");
console.log(array);

const result = bubbleSort(array);

console.log("\nSORTED:");
console.log(result.sorted);

console.log("\nCOMPARISONS:");
console.log(result.comparisons);

console.log("\nSWAPS:");
console.log(result.swaps);