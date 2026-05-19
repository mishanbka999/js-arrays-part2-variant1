const bubbleSort = require("./bubbleSort");
const selectionSort = require("./selectionSort");
const insertionSort = require("./insertionSort");
const mergeSort = require("./mergeSort");
const quickSort = require("./quickSort");

const {
    generateRandomArray
} = require("./testData");

function testAlgorithm(name, algorithm, array) {

    console.time(name);

    const result = algorithm(array);

    console.timeEnd(name);

    console.log("Comparisons:", result.comparisons);
    console.log("Swaps:", result.swaps);

    console.log("------------------");
}

function runBenchmark(size) {

    console.log(`\nARRAY SIZE: ${size}`);

    const array = generateRandomArray(size);

    testAlgorithm(
        "Bubble Sort",
        bubbleSort,
        array
    );

    testAlgorithm(
        "Selection Sort",
        selectionSort,
        array
    );

    testAlgorithm(
        "Insertion Sort",
        insertionSort,
        array
    );

    testAlgorithm(
        "Merge Sort",
        mergeSort,
        array
    );

    testAlgorithm(
        "Quick Sort",
        quickSort,
        array
    );
}

runBenchmark(100);
runBenchmark(1000);
runBenchmark(5000);