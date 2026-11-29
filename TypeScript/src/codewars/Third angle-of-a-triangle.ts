// You are given two interior angles (in degrees) of a triangle.

// Write a function to return the 3rd.

export const otherAngle = (a: number, b: number): number => {
  return 180 - (a + b);
};
