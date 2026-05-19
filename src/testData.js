function generateRandomArray(size) {
    return Array.from(
        { length: size },
        () => Math.floor(Math.random() * 10000)
    );
}

function generateSortedArray(size) {
    return Array.from(
        { length: size },
        (_, i) => i
    );
}

function generateReverseArray(size) {
    return Array.from(
        { length: size },
        (_, i) => size - i
    );
}

function generateEqualArray(size) {
    return Array(size).fill(5);
}

module.exports = {
    generateRandomArray,
    generateSortedArray,
    generateReverseArray,
    generateEqualArray
};