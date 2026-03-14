var reuse = require("./util/reuse");
var fs = require("fs");
var a = 5;
var b = 10;
var product = reuse.multiplyNumbers(a, b);
reuse.countArray([1, 2, 3, 4, 5]);
console.log("The product of a and b is: " + product);
reuse.printJSONContent({ name: "Alice", age: 30, city: "New York" });
console.log("The sum of a and b is: " + reuse.addNumbers(a, b));
console.log("The division of b by a is: " + reuse.divideNumbers(b, a));
console.log("Attempting division by zero: " + reuse.divideNumbers(a, 0));
fs.readFile("files/story.txt", "utf-8", function (err, content) {
  console.log(content);
});
