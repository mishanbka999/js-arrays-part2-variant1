function insertionSort(arr) {

    const array = [...arr];

    let comparisons = 0;
    let swaps = 0;

    for (let i = 1; i < array.length; i++) {

        let current = array[i];
        let j = i - 1;

        while (j >= 0 && array[j] > current) {

            comparisons++;

            array[j + 1] = array[j];

            swaps++;

            j--;
        }

        array[j + 1] = current;
    }

    return {
        sorted: array,
        comparisons,
        swaps
    };
}

module.exports = insertionSort;