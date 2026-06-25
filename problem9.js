function secondLargest(arr) {
    let unique = [...new Set(arr)].sort((a, b) => b - a);
    return unique[1];
}

console.log("Second Largest:", secondLargest([10, 50, 30, 80, 70]));