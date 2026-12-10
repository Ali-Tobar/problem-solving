// Description:
// This kata is about multiplying a given number by eight if it is an even number and by nine otherwise.

export function simpleMultiplication(num: number): number {
  if (num % 2 == 0) {
    return num * 8;
  }
  return num * 9;
}



// Another Solution
export function simpleMultiplication2(num: number): number {
  return num * (num % 2 === 0 ? 8 : 9);
}
