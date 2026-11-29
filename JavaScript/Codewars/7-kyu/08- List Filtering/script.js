// In this kata you will create a function that takes a list of non-negative integers and strings and returns a new list with the strings filtered out.

// Example
// filter_list([1,2,'a','b']) == [1,2]
// filter_list([1,'a','b',0,15]) == [1,0,15]
// filter_list([1,2,'aasf','1','123',123]) == [1,2,123]


//Solution
function filter_list(l) {
  let result = [];
  for (let element of l) {
    if (typeof element === "number") {
      result.push(element);
    }
  }
  return result;
}

console.log(filter_list([1, 2, "aasf", "1", "123", 123])); // [1,2,123]



//Another Solution
function filter_list2(l) {
  return l.filter((element) => typeof element === "number");
}
console.log(filter_list2([1, 2, "aasf", "1", "123", 123]));


//Another Solution
function filter_list3(l) {
  return l.filter((element) => Number.isInteger(element));
}
console.log(filter_list3([1, 2, "aasf", "1", "123", 123]));