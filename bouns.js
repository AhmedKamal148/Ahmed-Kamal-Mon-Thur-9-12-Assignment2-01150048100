let arr = [2, 3, 4, 7, 11];
let arr2 = [1, 2, 3, 4];
let k = 5;
let k2 = 2;

function findKthPositive(arr, k) {
  let missingCount = 0;
  let currentNumber = 1;

  while (missingCount < k) {
    if (!arr.includes(currentNumber)) {
      missingCount++;
    }
    if (missingCount === k) {
      return currentNumber;
    }
    currentNumber++;
  }
}

console.log(findKthPositive(arr, k));
console.log(findKthPositive(arr2, k2));
