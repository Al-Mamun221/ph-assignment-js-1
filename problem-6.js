/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var CurrentSalary= startingSalary;

for (var i=0; i<experience; i++){
    CurrentSalary=CurrentSalary*1.05;
}
console.log(CurrentSalary.toFixed(2));