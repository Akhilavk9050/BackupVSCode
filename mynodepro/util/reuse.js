module.exports = {
  addNumbers: function (a, b) {
    return a + b;
  },
  multiplyNumbers: function (a, b) {
    return a * b;
  },
  divideNumbers: function (a, b) {
    if (b === 0) {
      return "Division by zero error";
    }
    return a / b;
  },
  countArray: function (arr) {
    console.log("The length of the array is: " + arr.length);
  },
  printJSONContent: function (JSONData) {
    for (items in JSONData) {
      console.log(
        "The key is: " + items + " and the value is: " + JSONData[items]
      );
    }
  },
};
