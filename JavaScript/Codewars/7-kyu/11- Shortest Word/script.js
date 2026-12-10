// Simple, given a string of words, return the length of the shortest word(s).

// String will never be empty and you do not need to account for different data types.

function findShort(s) {
  const wordLengths = s.split(" ").map((el) => el.length);
  return Math.min(...wordLengths);
}
console.log(findShort("Let's travel abroad shall we"));
