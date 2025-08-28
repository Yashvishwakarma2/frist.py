// Day 3 Mini Task: Simple Student Marks Calculator

// Array of student objects
let students = [
    { name: "Amit", marks: [78, 82, 90] },
    { name: "Riya", marks: [88, 92, 79] },
    { name: "Karan", marks: [67, 72, 80] },
    { name: "Neha", marks: [90, 95, 98] }
];

// Function to calculate total marks
function calculateTotal(marks) {
    return marks.reduce((sum, mark) => sum + mark, 0);
}

// Function to calculate average marks
function calculateAverage(marks) {
    return calculateTotal(marks) / marks.length;
}

// Loop through each student and print details
students.forEach(student => {
    let total = calculateTotal(student.marks);
    let average = calculateAverage(student.marks);

    console.log(`Student: ${student.name}`);
    console.log(` Marks: ${student.marks}`);
    console.log(` Total: ${total}`);
    console.log(` Average: ${average.toFixed(2)}\n`);
});
