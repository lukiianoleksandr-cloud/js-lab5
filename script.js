// 1.1. Площа прямокутника
function computeAreaOfARectangle(length, width) {
  return length * width;
}
console.log("1.1: " + computeAreaOfARectangle(4, 8));

// 1.2. Площа круга
function computeAreaOfACircle(radius) {
  return Math.PI * Math.pow(radius, 2);
}
console.log("1.2: " + computeAreaOfACircle(4));

// 1.3. Піднесення до степеня
function computePower(base, exponent) {
  return Math.pow(base, exponent);
}
console.log("1.3: " + computePower(2, 3));

// 1.4. Квадратний корінь
function computeSquareRoot(number) {
  return Math.sqrt(number);
}
console.log("1.4: " + computeSquareRoot(9));

// 1.5. Сума довжин трьох слів
function getLengthOfThreeWords(word1, word2, word3) {
  return word1.length + word2.length + word3.length;
}
console.log("1.5: " + getLengthOfThreeWords('some', 'other', 'words'));

// 1.6. Об'єднання масивів
function joinArrays(arr1, arr2) {
  return arr1.concat(arr2);
}
console.log("1.6: " + joinArrays([1, 2], [3, 4]));

// 1.7. Добуток елементів масиву за ключем об'єкта
function getProductOfAllElementsAtProperty(obj, key) {
  if (
    !obj[key] ||
    !Array.isArray(obj[key]) ||
    obj[key].length === 0
  ) {
    return 0;
  }
  return obj[key].reduce((product, current) => product * current, 1);
}
var obj1_7 = { key: [1, 2, 3, 4] };
console.log("1.7: " + getProductOfAllElementsAtProperty(obj1_7, 'key'));

// 1.8. Сума цифр числа
function sumDigits(num) {
  var numStr = String(Math.abs(num));
  var sum = 0;
  for (var i = 0; i < numStr.length; i++) {
    var digit = parseInt(numStr[i]);
    if (num < 0 && i === 0) {
      sum -= digit;
    } else {
      sum += digit;
    }
  }
  return sum;
}
console.log("1.8 (1148): " + sumDigits(1148));
console.log("1.8 (-316): " + sumDigits(-316));

// 1.9. Найкоротше слово серед змішаних елементів
function findShortestWordAmongMixedElements(arr) {
  var words = arr.filter(function(element) {
    return typeof element === 'string';
  });
  if (words.length === 0) {
    return '';
  }
  return words.reduce(function(shortest, current) {
    return current.length < shortest.length ? current : shortest;
  }, words[0]);
}
console.log("1.9: " + findShortestWordAmongMixedElements([4, 'two', 2, "three"]));

// 1.10. Найменше число серед змішаних елементів
function findSmallestNumberAmongMixedElements(arr) {
  var numbers = arr.filter(function(element) {
    return typeof element === 'number';
  });
  if (numbers.length === 0) {
    return '';
  }
  return Math.min.apply(null, numbers);
}
console.log("1.10: " + findSmallestNumberAmongMixedElements([4, 'lincoln', 9, 'octopus']));

// 1.11. Операція modulo (без оператора %)
function modulo(num1, num2) {
  if (isNaN(num1) || isNaN(num2)) return NaN;
  if (num2 === 0) return NaN;
  if (num1 === 0) return 0;
  var absNum1 = Math.abs(num1);
  var absNum2 = Math.abs(num2);
  var remainder = absNum1 - (absNum2 * Math.floor(absNum1 / absNum2));
  return num1 < 0 ? -remainder : remainder;
}
console.log("1.11: " + modulo(25, 4));

// 1.12. Перевернути кожен фрагмент із n символів
function flipEveryNChars(str, n) {
  var result = '';
  for (var i = 0; i < str.length; i += n) {
    var chunk = str.substring(i, i + n);
    var reversedChunk = chunk.split('').reverse().join('');
    result += reversedChunk;
  }
  return result;
}
console.log("1.12: " + flipEveryNChars('a short example', 5));

// 1.13. Знайти єдине парне чи непарне число (Outlier)
function detectOutlierValue(str) {
  var numbers = str.split(' ').map(num => parseInt(num, 10));
  var evens = numbers.filter(num => num % 2 === 0);
  var odds = numbers.filter(num => num % 2 !== 0);
  var outlier = evens.length === 1 ? evens[0] : odds[0];
  var index = numbers.indexOf(outlier) + 1;
  var type = evens.length === 1 ? 'even' : 'odd';
  var restType = evens.length === 1 ? 'odd' : 'even';
  return index + ' - ' +
    (index === 1 ? 'First' : index === 2 ? 'Second' : index === 3 ? 'Third' : index + 'th') +
    ' number is ' + (type === 'even' ? 'even' : 'odd') +
    ', while the rest of the numbers are ' + (restType === 'even' ? 'even' : 'odd');
}
console.log("1.13 (2 4 7 8 10): " + detectOutlierValue("2 4 7 8 10"));

// 1.14. Знайти пару чисел, що дає задану суму
function findPairForSum(array, sum) {
  var seen = {};
  for (var i = 0; i < array.length; i++) {
    var complement = sum - array[i];
    if (seen[complement]) {
      return [complement, array[i]];
    }
    seen[array[i]] = true;
  }
  return [];
}
console.log("1.14: " + findPairForSum([3, 34, 4, 12, 5, 2], 9));

// 1.15. Дзеркальне відображення (РЕВЕРС) - ВІДПОВІДНО ДО ФОРМУЛЮВАННЯ В ДОКУМЕНТІ
function areStringsReverse(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  var reversedStr1 = str1.split('').reverse().join('');
  return reversedStr1 === str2;
}
console.log("1.15 (Reverse): " + areStringsReverse('hello', 'olleh'));

// 1.16. Бінарний пошук
function search(arr, target) {
  var low = 0;
  var high = arr.length - 1;
  while (low <= high) {
    var mid = Math.floor((low + high) / 2);
    var guess = arr[mid];
    if (guess === target) {
      return mid;
    } else if (guess < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return -1;
}
console.log("1.16: " + search([1, 3, 16, 22, 31, 33, 34], 31));

// Ізограма
function isIsogram(str) {
  var sanitizedStr = str.toLowerCase().replace(/[^a-zа-яєіїґ]/g, '');
  var charSet = new Set(sanitizedStr);
  return charSet.size === sanitizedStr.length;
}
console.log("Ізограма: " + isIsogram('aba'));

// Паліндром у реченні
function hasPalindromeWord(sentence) {
  var words = sentence.toLowerCase().match(/\b\w+\b/g);
  if (!words) return false;
  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    var reversedWord = word.split('').reverse().join('');
    if (word.length > 1 && word === reversedWord) {
      return true;
    }
  }
  return false;
}
console.log("Паліндром: " + hasPalindromeWord('level radar'));