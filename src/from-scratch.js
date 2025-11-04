// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`);
  });
};

const makePeopleHappy = (arr) => {
  arr.forEach((person) => {
    person.isHappy = true;
  });
};

const getEvenNumbers = (arr) => {
  return arr.filter((num) => num % 2 == 0);
};

const doubleEveryNumber = (arr) => {
  return arr.map((num) => num * 2);
};

const convertToBooleans = (arr) => {
  return arr.map((value) => Boolean(value));
};

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i]);
  }
};

const myMap = (arr, callback) => {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr[i] = callback(arr[i], i);
  }
  return newArr;
};

const myFilter = (arr, callback) => {
  const passes = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) {
      passes.push(arr[i]);
    }
  }
  return passes;
};

const myFind = (arr, callback) => {
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i])) return arr[i];
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
