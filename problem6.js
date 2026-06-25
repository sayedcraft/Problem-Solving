function findDuplicates(arr) {
    let seen = new Set();
    let duplicates = new Set();
    for (let item of arr) {
        if (seen.has(item)) duplicates.add(item);
        else seen.add(item);
    }
    return Array.from(duplicates);
}

console.log("Duplicates:", findDuplicates([1, 3, 5, 3, 7, 1]));