function mergeSort(arr) {

    let comparisons = 0;

    function merge(left, right) {

        const result = [];

        while (left.length && right.length) {

            comparisons++;

            if (left[0] < right[0]) {
                result.push(left.shift());
            } else {
                result.push(right.shift());
            }
        }

        return [
            ...result,
            ...left,
            ...right
        ];
    }

    function sort(array) {

        if (array.length <= 1) {
            return array;
        }

        const middle = Math.floor(array.length / 2);

        const left = sort(array.slice(0, middle));
        const right = sort(array.slice(middle));

        return merge(left, right);
    }

    return {
        sorted: sort(arr),
        comparisons,
        swaps: 0
    };
}

module.exports = mergeSort;