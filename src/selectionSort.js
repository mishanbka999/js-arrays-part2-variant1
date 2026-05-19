function selectionSort(arr) {

    const array = [...arr];

    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < array.length; i++) {

        let min = i;

        for (let j = i + 1; j < array.length; j++) {

            comparisons++;

            if (array[j] < array[min]) {
                min = j;
            }
        }

        if (min !== i) {

            [array[i], array[min]] =
                [array[min], array[i]];

            swaps++;
        }
    }

    return {
        sorted: array,
        comparisons,
        swaps
    };
}

module.exports = selectionSort;