function findLargest(arr) {
    let largest = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largest) {
            largest = arr[i];
        }
    }

    return largest;
}

const myArray = [12, 45, 7, 90, 23];
console.log("Largest:", findLargest(myArray));