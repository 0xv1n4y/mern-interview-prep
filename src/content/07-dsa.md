# DSA patterns

Online tests and the first technical round almost always have **1–2 easy or medium problems** on arrays, strings and hash maps. You don't need hard algorithms for a 3+ year full-stack role. You need **8 patterns**, practised until they feel normal. Every problem here **runs in your browser**: write the code, press **▶ Run tests**, and open hints one at a time only if you're stuck.

:::note
**Daily habit (30 minutes):** one problem from this page. Try for 10 minutes before opening a hint. Then **say your approach out loud** as if the interviewer is listening: that talking part is half the score.
:::

## Key terms in plain English

| Term | What it means (simply) |
|---|---|
| Algorithm | A step-by-step recipe to solve a problem. |
| Big-O | How the work grows when the input grows. O(n) = one pass; O(n²) = a loop inside a loop. |
| Hash map | A JavaScript `Map` or object: find a value by its key in one step. |
| Set | A list with no duplicates; checking "is it in there?" takes one step. |
| Two pointers | Two index variables that move through the array, often from both ends. |
| Sliding window | A range `[left, right]` that grows and shrinks as you move through an array or string. |
| Stack | Last in, first out, like a pile of plates. In JS: `push` and `pop` on an array. |
| Binary search | In a **sorted** list, check the middle and throw away half each time. |
| Recursion | A function that calls itself on a smaller piece of the problem. |

## How to solve any problem in an interview

### How do you approach a coding problem in an interview? {basic} {p1}

:::quick
**Understand (repeat it back + ask about edge cases) → examples → brute force first → better approach → code → test with your examples → say the time and space.**
**Why it matters:** interviewers grade your thinking out loud as much as the final code.
:::

**📖 Explanation**

```mermaid
flowchart LR
  U["1 · Understand<br/>repeat + edge cases"] --> E["2 · Examples<br/>small input by hand"] --> B["3 · Brute force<br/>say it, with Big-O"] --> O["4 · Optimise<br/>which pattern?"] --> C["5 · Code<br/>clear names"] --> T["6 · Test<br/>walk through"]
```

**Which pattern? Quick guide:**

| The problem says… | Try |
|---|---|
| "find a pair / count / seen before / duplicates" | **hash map or Set** |
| "sorted array", "pair from both ends", "palindrome" | **two pointers** |
| "longest / shortest substring or subarray" | **sliding window** |
| "brackets", "undo", "next greater" | **stack** |
| "sorted" + "find" | **binary search** |
| "all combinations", "tree", "nested" | **recursion** |

:::say
- First I **repeat the problem** in my own words and ask about **edge cases**: empty input, duplicates, negative numbers, very large input.
- I work through **one small example by hand**.
- I say the **brute-force** idea and its Big-O, then look for a **better pattern**, usually a hash map, two pointers or a sliding window.
- I write **clean code** with clear names, then **test it** by walking through my example, and finish with the **time and space complexity**.
:::

:::warn
Don't start typing in silence. Even if you know the answer, explain the approach first. A silent correct answer scores lower than a talked-through one.
:::

### What is Big-O? Explain it simply. {basic} {p1}

:::quick
**Big-O says how the work grows when the input grows: O(1) same work always, O(n) one pass, O(n log n) good sorting, O(n²) a loop inside a loop.**
**Why it matters:** you must state the complexity after every coding answer.
:::

:::simple
Finding a name in a phone contact list by scrolling = **O(n)**. Typing the name in search (hash lookup) = **O(1)**. Comparing every person with every other person = **O(n²)**.
:::

| Big-O | Name | Example | 1,000 items → steps |
|---|---|---|---|
| O(1) | constant | `map.get(key)`, `arr[5]` | 1 |
| O(log n) | logarithmic | binary search | ~10 |
| O(n) | linear | one `for` loop | 1,000 |
| O(n log n) | | `arr.sort()` | ~10,000 |
| O(n²) | quadratic | loop inside a loop | 1,000,000 |

:::say
- Big-O describes **how the running time or memory grows** as the input gets bigger.
- One loop over the array is **O(n)**; a loop inside a loop is **O(n²)**; a `Map` lookup is **O(1)**; sorting is **O(n log n)**.
- **Space** complexity is the same idea for extra memory: a new `Map` of all items is O(n) space.
- In interviews I usually trade a little **memory for speed**, for example using a `Map` to turn O(n²) into O(n).
:::

## Pattern 1: Hash map and Set

### Practice: Valid anagram {basic} {p1}

Two strings are **anagrams** if they have the same letters the same number of times (`"listen"` and `"silent"`). Write `isAnagram(a, b)`.

:::practice
```js starter
function isAnagram(a, b) {
  // your code here
}
```
```js tests
check(isAnagram("listen", "silent"), true, "listen / silent");
check(isAnagram("rat", "car"), false, "rat / car");
check(isAnagram("aab", "abb"), false, "same letters, different counts");
check(isAnagram("", ""), true, "two empty strings");
```
:::

:::hint
If the lengths differ, it can't be an anagram. Otherwise, count each letter of `a`.
:::

:::hint
Use a `Map`: add 1 for each letter in `a`, subtract 1 for each letter in `b`. If any count goes below 0, return false.
:::

:::solution
```js
function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = new Map();
  for (const ch of a) count.set(ch, (count.get(ch) || 0) + 1);
  for (const ch of b) {
    if (!count.get(ch)) return false;   // missing or already used up
    count.set(ch, count.get(ch) - 1);
  }
  return true;
}
```
**Explain it:** one pass to count, one pass to use up the counts. **O(n) time, O(k) space** (k = different letters). The short way, sorting both strings and comparing, is O(n log n).
:::

### Practice: First non-repeating character {basic} {p2}

Return the **index** of the first character that appears only once in the string, or `-1` if there is none.

:::practice
```js starter
function firstUnique(s) {
  // your code here
}
```
```js tests
check(firstUnique("leetcode"), 0, "l is unique");
check(firstUnique("loveleetcode"), 2, "v at index 2");
check(firstUnique("aabb"), -1, "no unique character");
```
:::

:::hint
Two passes: first count every character, then find the first one whose count is 1.
:::

:::solution
```js
function firstUnique(s) {
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  for (let i = 0; i < s.length; i++) if (count[s[i]] === 1) return i;
  return -1;
}
```
**Explain it:** counting first means the second pass can answer in one step per character. **O(n) time.**
:::

### Practice: Most frequent element {basic} {p2}

Return the value that appears **most often** in the array. If there's a tie, return the one that reached that count first.

:::practice
```js starter
function mostFrequent(arr) {
  // your code here
}
```
```js tests
check(mostFrequent([1, 3, 2, 3, 4, 3]), 3, "3 appears three times");
check(mostFrequent(["a", "b", "b", "a", "c", "b"]), "b", "strings work too");
check(mostFrequent([7]), 7, "single element");
```
:::

:::hint
Keep a `Map` of counts, plus the best value and best count so far. Update the best only when a count becomes **greater** than it.
:::

:::solution
```js
function mostFrequent(arr) {
  const count = new Map();
  let best = arr[0], bestCount = 0;
  for (const x of arr) {
    const c = (count.get(x) || 0) + 1;
    count.set(x, c);
    if (c > bestCount) { best = x; bestCount = c; }
  }
  return best;
}
```
**Explain it:** one pass, counting and tracking the leader at the same time. **O(n) time, O(n) space.**
:::

### Practice: Group anagrams {mid} {p3}

Group words that are anagrams of each other. Return the groups in the order their first word appears.

:::practice
```js starter
function groupAnagrams(words) {
  // your code here
}
```
```js tests
check(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]), [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]], "classic example");
check(groupAnagrams([""]), [[""]], "empty word");
```
:::

:::hint
Anagrams become the **same string** when you sort their letters. Use that sorted string as a `Map` key.
:::

:::solution
```js
function groupAnagrams(words) {
  const groups = new Map();
  for (const w of words) {
    const key = [...w].sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}
```
**Explain it:** a `Map` keeps insertion order, so the groups come out in first-seen order. **O(n · k log k)** for n words of length k.
:::

### Practice: Find the missing number {basic} {p2}

The array holds every number from `0` to `n` **except one**. Find the missing one.

:::practice
```js starter
function missingNumber(nums) {
  // your code here
}
```
```js tests
check(missingNumber([3, 0, 1]), 2, "missing 2");
check(missingNumber([0, 1]), 2, "missing the last");
check(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]), 8, "missing 8");
```
:::

:::hint
The sum of 0..n is `n * (n + 1) / 2`, where n = `nums.length`.
:::

:::solution
```js
function missingNumber(nums) {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  const actual = nums.reduce((sum, x) => sum + x, 0);
  return expected - actual;
}
```
**Explain it:** expected total minus actual total is the missing number. **O(n) time, O(1) space.** A Set also works but uses O(n) space.
:::

## Pattern 2: Two pointers

### Practice: Valid palindrome (ignore spaces and symbols) {basic} {p2}

Return true if the string reads the same both ways, **ignoring case, spaces and punctuation**. `"A man, a plan, a canal: Panama"` → true.

:::practice
```js starter
function isPalindrome(s) {
  // your code here
}
```
```js tests
check(isPalindrome("A man, a plan, a canal: Panama"), true, "classic sentence");
check(isPalindrome("race a car"), false, "not a palindrome");
check(isPalindrome(" "), true, "only a space");
check(isPalindrome("No 'x' in Nixon"), true, "quotes and case");
```
:::

:::hint
Put one pointer at the start and one at the end. Skip anything that isn't a letter or digit.
:::

:::hint
A letter-or-digit test: `/[a-z0-9]/i.test(ch)`. Compare with `toLowerCase()`.
:::

:::solution
```js
function isPalindrome(s) {
  const ok = (ch) => /[a-z0-9]/i.test(ch);
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (!ok(s[l])) { l++; continue; }
    if (!ok(s[r])) { r--; continue; }
    if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;
    l++; r--;
  }
  return true;
}
```
**Explain it:** the two pointers walk towards each other, skipping symbols. **O(n) time, O(1) space**, better than building a cleaned and reversed copy.
:::

### Practice: Move zeroes to the end {basic} {p2}

Move all `0`s to the end **in place**, keeping the order of the other numbers. Return the same array.

:::practice
```js starter
function moveZeroes(nums) {
  // your code here
  return nums;
}
```
```js tests
check(moveZeroes([0, 1, 0, 3, 12]), [1, 3, 12, 0, 0], "classic");
check(moveZeroes([0]), [0], "single zero");
check(moveZeroes([1, 2, 3]), [1, 2, 3], "no zeroes");
```
:::

:::hint
Keep a pointer `write` for "where the next non-zero goes". Walk with `read`; when you find a non-zero, put it at `write` and move `write` forward.
:::

:::solution
```js
function moveZeroes(nums) {
  let write = 0;
  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) nums[write++] = nums[read];
  }
  while (write < nums.length) nums[write++] = 0;
  return nums;
}
```
**Explain it:** a slow pointer and a fast pointer. **O(n) time, O(1) extra space.**
:::

### Practice: Pair with a target sum in a sorted array {basic} {p2}

The array is **sorted**. Return the **indexes** `[i, j]` of two numbers that add up to `target`, or `[]` if none.

:::practice
```js starter
function pairSum(sorted, target) {
  // your code here
}
```
```js tests
check(pairSum([1, 2, 4, 7, 11, 15], 15), [2, 4], "4 + 11");
check(pairSum([2, 7, 11, 15], 9), [0, 1], "2 + 7");
check(pairSum([1, 2, 3], 10), [], "no pair");
```
:::

:::hint
Start with `l = 0` and `r = last`. If the sum is too small, move `l` right; if too big, move `r` left.
:::

:::solution
```js
function pairSum(sorted, target) {
  let l = 0, r = sorted.length - 1;
  while (l < r) {
    const sum = sorted[l] + sorted[r];
    if (sum === target) return [l, r];
    if (sum < target) l++; else r--;
  }
  return [];
}
```
**Explain it:** because the array is sorted, each step safely throws one number away. **O(n) time, O(1) space.** For an **unsorted** array use a hash map (Two Sum).
:::

## Pattern 3: Sliding window

### Practice: Maximum sum of k consecutive numbers {basic} {p2}

Return the largest sum of any `k` numbers that sit **next to each other**.

:::practice
```js starter
function maxSumK(nums, k) {
  // your code here
}
```
```js tests
check(maxSumK([2, 1, 5, 1, 3, 2], 3), 9, "5 + 1 + 3");
check(maxSumK([1, 9, -1, -2, 7, 3, -1, 2], 4), 13, "9 - 1 - 2 + 7");
check(maxSumK([5], 1), 5, "single number");
```
:::

:::hint
Add the first k numbers. Then slide: add the new number on the right and subtract the one that leaves on the left.
:::

:::solution
```js
function maxSumK(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];   // one in, one out
    best = Math.max(best, sum);
  }
  return best;
}
```
**Explain it:** instead of re-adding k numbers each time (O(n·k)), the window updates in one step. **O(n) time.**
:::

### Practice: Longest substring without repeating characters {mid} {p2}

Return the **length** of the longest part of the string with no repeated characters. `"abcabcbb"` → 3 (`"abc"`).

:::practice
```js starter
function longestUnique(s) {
  // your code here
}
```
```js tests
check(longestUnique("abcabcbb"), 3, "abc");
check(longestUnique("bbbbb"), 1, "b");
check(longestUnique("pwwkew"), 3, "wke");
check(longestUnique(""), 0, "empty string");
check(longestUnique("abba"), 2, "window must never move left");
```
:::

:::hint
Keep a window `[left, i]` with no repeats. Remember the **last index** where you saw each character in a `Map`.
:::

:::hint
When `s[i]` was seen **inside** the current window, move `left` to one past that index: `left = Math.max(left, last.get(ch) + 1)`.
:::

:::solution
```js
function longestUnique(s) {
  const last = new Map();
  let left = 0, best = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (last.has(ch)) left = Math.max(left, last.get(ch) + 1);
    last.set(ch, i);
    best = Math.max(best, i - left + 1);
  }
  return best;
}
```
**Explain it:** the window only moves forward, so every character is handled once. **O(n) time.** The `Math.max` stops `left` from jumping backwards (the `"abba"` case).
:::

## Pattern 4: Stack

### Practice: Valid parentheses {basic} {p1}

Return true if every bracket `()[]{}` is closed in the right order.

:::practice
```js starter
function isValid(s) {
  // your code here
}
```
```js tests
check(isValid("()[]{}"), true, "simple pairs");
check(isValid("{[()]}"), true, "nested");
check(isValid("(]"), false, "wrong type");
check(isValid("([)]"), false, "wrong order");
check(isValid("(("), false, "never closed");
```
:::

:::hint
Push every opening bracket onto a stack. On a closing bracket, the top of the stack must be its matching opener.
:::

:::solution
```js
function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const ch of s) {
    if (!pairs[ch]) stack.push(ch);              // opening bracket
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;                     // nothing left open
}
```
**Explain it:** the most recent opener must close first, which is exactly last-in-first-out. **O(n) time, O(n) space.**
:::

## Pattern 5: Binary search

### Practice: Binary search {basic} {p2}

Return the index of `target` in a **sorted** array, or `-1`.

:::practice
```js starter
function binarySearch(arr, target) {
  // your code here
}
```
```js tests
check(binarySearch([1, 3, 5, 7, 9, 11], 7), 3, "found in the middle");
check(binarySearch([1, 3, 5, 7, 9, 11], 1), 0, "first element");
check(binarySearch([1, 3, 5, 7, 9, 11], 4), -1, "not present");
check(binarySearch([], 4), -1, "empty array");
```
:::

:::hint
Keep `lo` and `hi`. Look at `mid = Math.floor((lo + hi) / 2)`. Too small → `lo = mid + 1`; too big → `hi = mid - 1`.
:::

:::solution
```js
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return -1;
}
```
**Explain it:** each step throws away half the remaining items. **O(log n) time**: about 20 steps for a million items.
:::

## Pattern 6: Arrays and sorting

### Practice: Merge two sorted arrays {basic} {p2}

Merge two sorted arrays into one sorted array **without** calling `sort()`.

:::practice
```js starter
function mergeSorted(a, b) {
  // your code here
}
```
```js tests
check(mergeSorted([1, 3, 5], [2, 4, 6]), [1, 2, 3, 4, 5, 6], "interleaved");
check(mergeSorted([], [1, 2]), [1, 2], "one empty");
check(mergeSorted([1, 1], [1]), [1, 1, 1], "duplicates");
```
:::

:::hint
One pointer in each array. Take the smaller front item each time, then add whatever is left over.
:::

:::solution
```js
function mergeSorted(a, b) {
  const out = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return out.concat(a.slice(i), b.slice(j));
}
```
**Explain it:** this is the "merge" step of merge sort. **O(n + m) time.**
:::

### Practice: Maximum subarray sum (Kadane) {mid} {p2}

Return the largest sum of any **non-empty run of neighbours** in the array (numbers can be negative).

:::practice
```js starter
function maxSubarray(nums) {
  // your code here
}
```
```js tests
check(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6, "4, -1, 2, 1");
check(maxSubarray([-3, -1, -2]), -1, "all negative");
check(maxSubarray([5, 4, -1, 7, 8]), 23, "whole array");
```
:::

:::hint
At each number, decide: is it better to **extend** the current run, or **start fresh** from this number?
:::

:::solution
```js
function maxSubarray(nums) {
  let current = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);   // extend or restart
    best = Math.max(best, current);
  }
  return best;
}
```
**Explain it:** a negative running total only hurts what comes next, so you drop it. **O(n) time, O(1) space.**
:::

### Practice: Rotate an array by k steps {basic} {p2}

Rotate the array to the **right** by `k` steps. `[1,2,3,4,5]`, k = 2 → `[4,5,1,2,3]`.

:::practice
```js starter
function rotate(nums, k) {
  // your code here
}
```
```js tests
check(rotate([1, 2, 3, 4, 5], 2), [4, 5, 1, 2, 3], "k = 2");
check(rotate([1, 2, 3], 4), [3, 1, 2], "k bigger than length");
check(rotate([1], 3), [1], "single item");
```
:::

:::hint
`k` can be bigger than the length, so use `k % nums.length` first. Then the last k items come to the front.
:::

:::solution
```js
function rotate(nums, k) {
  const n = nums.length;
  k = k % n;
  return [...nums.slice(n - k), ...nums.slice(0, n - k)];
}
```
**Explain it:** O(n) time. If asked to do it **in place**, reverse the whole array, then reverse the first k and the rest.
:::

## Pattern 7: Recursion

### Practice: Fibonacci with memoisation {mid} {p3}

Return the n-th Fibonacci number (`fib(0) = 0`, `fib(1) = 1`). It must be fast for `n = 50`.

:::practice
```js starter
function fib(n) {
  // your code here
}
```
```js tests
check(fib(0), 0, "fib(0)");
check(fib(10), 55, "fib(10)");
check(fib(50), 12586269025, "fib(50) quickly");
```
:::

:::hint
Plain recursion `fib(n-1) + fib(n-2)` repeats the same work millions of times. Save each answer in a `Map` the first time you compute it.
:::

:::solution
```js
function fib(n, memo = new Map()) {
  if (n < 2) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fib(n - 1, memo) + fib(n - 2, memo);
  memo.set(n, value);
  return value;
}
```
**Explain it:** memoisation turns **O(2ⁿ)** into **O(n)**. A simple loop with two variables is also O(n) with O(1) space.
:::

### Practice: Count the strings in nested data {mid} {p3}

Count how many **string values** exist anywhere inside a nested object or array.

:::practice
```js starter
function countStrings(value) {
  // your code here
}
```
```js tests
check(countStrings({ a: "x", b: { c: "y", d: [1, "z"] } }), 3, "x, y, z");
check(countStrings([1, 2, [3, ["hi"]]]), 1, "deep in arrays");
check(countStrings("solo"), 1, "a plain string");
check(countStrings(null), 0, "null");
```
:::

:::hint
Base cases: a string counts 1; anything that isn't an object counts 0. Otherwise, add up the count of every child (`Object.values` works for arrays too).
:::

:::solution
```js
function countStrings(value) {
  if (typeof value === "string") return 1;
  if (value === null || typeof value !== "object") return 0;
  return Object.values(value).reduce((sum, v) => sum + countStrings(v), 0);
}
```
**Explain it:** recursion fits **nested** data (JSON, folders, comments with replies). Each call handles one level and hands the children to itself.
:::
