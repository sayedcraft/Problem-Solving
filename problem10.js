function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log("Remove Duplicates:", removeDuplicates([1, 2, 2, 3, 4, 4, 5]));