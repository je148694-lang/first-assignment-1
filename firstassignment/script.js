let studentName = "Aarav Sharma";
let maths = 88;
let science = 92;
let english = 79;

let total = maths + science + english;
let percentage = (total / 300) * 100;
let grade;

if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

alert(studentName + "\nTotal: " + total + " / 300\nPercentage: " + percentage.toFixed(2) + "%\nGrade: " + grade);

if (percentage > 80 && maths > 60 && science > 60 && english > 60) {
  alert("Eligible for scholarship");
}

let evens = "";
let sum = 0;
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    evens += i + " ";
    sum += i;
  }
}
alert("Even numbers: " + evens + "\nSum: " + sum);