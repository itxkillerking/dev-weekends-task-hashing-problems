/*
Problem: Group Anagrams

Difficulty: Medium
Topic: Hashing
Platform: Anti Gravity

Problem Breakdown:
Group all strings that are anagrams of each other.

Approach:
Sort each word.
Use the sorted word as the key in a hash map.
Store all original words under the same key.

Time Complexity: O(n * k log k)
Space Complexity: O(n)
*/

function groupAnagrams(words) {

    const groups = {};

    for (let word of words) {
        let key = word.split("").sort().join("");
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(word);
    }
    return Object.values(groups);
}


//Test Case

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));