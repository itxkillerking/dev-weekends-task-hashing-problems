/*
Problem: Valid Anagram

Difficulty: Easy
Topic: Hashing
Platform: Anti Gravity

Problem Breakdown:
Given two strings, determine whether they are anagrams.
Two strings are anagrams if they contain the same characters
with the same frequency.

Approach:
Count the frequency of every character in the first string.
Decrease the count using the second string.
If every count becomes zero, the strings are anagrams.

Time Complexity: O(n)
Space Complexity: O(n)

*/

function isAnagram(firstWord, secondWord) {

    if (firstWord.length !== secondWord.length) {
        return false;
    }

    const charCount = {};

    for (let char of firstWord) {
        charCount[char] = (charCount[char] || 0) + 1;
    }

    for (let char of secondWord) {
        if (!charCount[char]) {
            return false;
        }

        charCount[char]--;
    }

    return true;
}


//Test Cases

console.log(isAnagram("anagram", "nagaram"));
console.log(isAnagram("rat", "car"));