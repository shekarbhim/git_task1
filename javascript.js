// 1. check prime number
//A prime number is a number greater than 1 that has exactly two divisors: 1 and itself.Examples: 2, 3, 5, 7, 11, 13, …
function checkPrimeNumber(num) {
  if (num <= 1) {
    return false;
  }
  if (num === 2) {
    return true;
  }

  if (num % 2 === 0) {
    return false;
  }
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) {
      return false;
    }
    return true;
  }
}
console.log(checkPrimeNumber(1)); // false
console.log(checkPrimeNumber(2)); // true
console.log(checkPrimeNumber(10)); // false
console.log(checkPrimeNumber(11)); // true
console.log(checkPrimeNumber(21)); // false

//2.  String Palindrome: sequence of characters that reads the same forwards and backwards
function isPalindrome(str) {
  let word = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let reversedWord = word.split("").reverse().join("");
  return word === reversedWord;
}
console.log(isPalindrome("madam")); // true
console.log(isPalindrome("L e v e l")); // convert to lower case and remove spaces, true
console.log(isPalindrome("hello")); // flase

//3.Anagram of two strings: two strings contain the same characters with the same frequency, but possibly in a different order.
function isAnagram(str1, str2) {
  let word1 = str1.toLowerCase().replace(/[^a-z0-9]/g, "");
  let word2 = str2.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (word1.length !== word2.length) {
    return false;
  }
  let anagramWord1 = word1.split("").sort().join("");
  let anagramWord2 = word2.split("").sort().join("");
  return anagramWord1 === anagramWord2;
}
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("triangle", "Integral")); // true
console.log(isAnagram("ball", "call")); // false
