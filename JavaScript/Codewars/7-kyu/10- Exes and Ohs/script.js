// Check to see if a string has the same amount of 'x's and 'o's. The method must return a boolean and be case insensitive. The string can contain any char.

// Examples input/output:

// XO("ooxx") => true
// XO("xooxx") => false
// XO("ooxXm") => true
// XO("zpzpzpp") => true // when no 'x' and 'o' is present should return true
// XO("zzoo") => false

//Solution
function XO(str) {
  let xCount = 0;
  let oCount = 0;

  for (let char of str.toLowerCase()) {
    if (char === "x") xCount++;
    if (char === "o") oCount++;
  }

  return xCount === oCount;
}
console.log(XO("ooxx"));




//Another Solution
function XO2(str) {
  let LowerStr = str.toLowerCase();

  let xCount = LowerStr.split("x").length - 1;
  let oCount = LowerStr.split("o").length - 1;

  return xCount == oCount;
}
console.log(XO2("ooxx"));



//Another Solution
function XO_3(str) {
  const chars = [...str.toLowerCase()];
  const xCount = chars.filter((char) => char === "x").length;
  const oCount = chars.filter((char) => char === "o").length;
  return xCount === oCount;
}
console.log(XO_3("ooxx"));
