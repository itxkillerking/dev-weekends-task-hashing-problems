/*
Problem: Longest Consecutive Sequence

Difficulty: Hard
Topic: Hashing
Platform: Anti Gravity

Problem Breakdown:
Find the length of the longest sequence of consecutive
numbers in an unsorted array.

Approach:
Store every number inside a Set.
Only start counting if the previous number does not exist.
Keep extending the sequence while the next number exists.

Time Complexity: O(n)
Space Complexity: O(n)
*/

function longestConsecutive(numbers) {

    const numberSet = new Set(numbers);
    let longestLength = 0;
    for (let number of numberSet) {

        if (!numberSet.has(number - 1)) {

            let currentNumber = number;
            let currentLength = 1;

            while (numberSet.has(currentNumber + 1)) {
                currentNumber++;
                currentLength++;
            }

            longestLength = Math.max(longestLength, currentLength);
        }
    }

    return longestLength;
}


//Test Cases

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));