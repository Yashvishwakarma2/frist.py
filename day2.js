// Day 2 Mini Task: Find highest marks from an array

// Sample array of student marks
let marks = [45, 67, 89, 34, 92, 76, 58, 99, 81];

// Function to find highest marks
function findHighestMark(arr) {
    let highest = arr[0]; // assume first element is highest initially
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > highest) {
            highest = arr[i]; // update highest
        }
    }
    return highest;
}

// Call function
let highestMark = findHighestMark(marks);

// Print result
console.log("Highest Marks: " + highestMark);
