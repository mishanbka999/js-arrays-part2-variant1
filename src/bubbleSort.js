function bubbleSort(arr) {

    const array = [...arr];

    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < array.length; i++) {

        for (let j = 0; j < array.length - i - 1; j++) {

            comparisons++;

            if (array[j] > array[j + 1]) {

                [array[j], array[j + 1]] =
                    [array[j + 1], array[j]];

                swaps++;
            }
        }
    }

    return {
        sorted: array,
        comparisons,
        swaps
    };
}

module.exports = bubbleSort;