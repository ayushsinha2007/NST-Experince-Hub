export type CodeDifficulty = 'easy' | 'medium' | 'hard';

export type CodeTopic =
  | 'Variables'
  | 'Arithmetic'
  | 'Comparisons'
  | 'If-Else'
  | 'Loops'
  | 'Strings'
  | 'Lists'
  | 'Logical Operators';

export interface CodeQuestion {
  id: string;
  difficulty: CodeDifficulty;
  topic: CodeTopic;
  code: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const CODE_CRACKER_QUESTIONS: CodeQuestion[] = [
  // EASY (8)
  {
    id: 'cc-e1',
    difficulty: 'easy',
    topic: 'Variables',
    code: `apples = 4
apples = apples + 3
print(apples)`,
    options: ['4', '7', '43', 'Error'],
    correctIndex: 1,
    explanation:
      'Variables can be updated! apples starts at 4, then apples + 3 computes 7 and stores it back into apples.',
  },
  {
    id: 'cc-e2',
    difficulty: 'easy',
    topic: 'Arithmetic',
    code: `a = 17
b = 5
print(a // b, a % b)`,
    options: ['3.4 2', '3 2', '3 3', '4 2'],
    correctIndex: 1,
    explanation:
      '// is floor (integer) division (17 // 5 = 3), and % is the remainder (17 % 5 = 2).',
  },
  {
    id: 'cc-e3',
    difficulty: 'easy',
    topic: 'Strings',
    code: `word = "NST"
print(word * 3)`,
    options: ['NST3', 'NST NST NST', 'NSTNSTNST', 'Error'],
    correctIndex: 2,
    explanation:
      'Multiplying a string by an integer repeats it back-to-back with no extra spaces: "NSTNSTNST".',
  },
  {
    id: 'cc-e4',
    difficulty: 'easy',
    topic: 'Comparisons',
    code: `score = 18
print(score >= 18)`,
    options: ['True', 'False', '18', 'score >= 18'],
    correctIndex: 0,
    explanation:
      'Comparison operators return a boolean (True or False). Since 18 is greater than or equal to 18, it prints True.',
  },
  {
    id: 'cc-e5',
    difficulty: 'easy',
    topic: 'If-Else',
    code: `temp = 22
if temp > 25:
    print("Warm")
else:
    print("Pleasant")`,
    options: ['Warm', 'Pleasant', '22', 'Nothing'],
    correctIndex: 1,
    explanation:
      '22 > 25 is False, so Python skips the if block and runs the else block, printing "Pleasant".',
  },
  {
    id: 'cc-e6',
    difficulty: 'easy',
    topic: 'Lists',
    code: `colors = ["sage", "peach", "navy"]
print(colors[1])`,
    options: ['sage', 'peach', 'navy', '1'],
    correctIndex: 1,
    explanation:
      'Python lists are 0-indexed: index 0 is "sage", index 1 is "peach", and index 2 is "navy".',
  },
  {
    id: 'cc-e7',
    difficulty: 'easy',
    topic: 'Loops',
    code: `total = 0
for n in range(1, 4):
    total += n
print(total)`,
    options: ['6', '10', '3', '4'],
    correctIndex: 0,
    explanation:
      'range(1, 4) produces 1, 2, 3 (it stops before 4). Adding them gives 1 + 2 + 3 = 6.',
  },
  {
    id: 'cc-e8',
    difficulty: 'easy',
    topic: 'Logical Operators',
    code: `has_pass = True
is_late = False
print(has_pass and not is_late)`,
    options: ['True', 'False', 'None', 'Error'],
    correctIndex: 0,
    explanation:
      'not is_late flips False to True. True and True evaluates to True.',
  },

  // MEDIUM (8)
  {
    id: 'cc-m1',
    difficulty: 'medium',
    topic: 'Variables',
    code: `x = 10
y = x
x = 25
print(y)`,
    options: ['10', '25', '35', 'Error'],
    correctIndex: 0,
    explanation:
      'y = x copies the reference to the integer 10. Reassigning x to 25 does not change what y points to, so y stays 10.',
  },
  {
    id: 'cc-m2',
    difficulty: 'medium',
    topic: 'Arithmetic',
    code: `result = 2 + 3 * 2 ** 2
print(result)`,
    options: ['20', '14', '38', '100'],
    correctIndex: 1,
    explanation:
      'Exponentiation (**) runs first: 2 ** 2 = 4. Then multiplication: 3 * 4 = 12. Finally addition: 2 + 12 = 14.',
  },
  {
    id: 'cc-m3',
    difficulty: 'medium',
    topic: 'Strings',
    code: `text = "Olympiad"
print(text[1:5])`,
    options: ['Olym', 'lymp', 'lympi', 'ympi'],
    correctIndex: 1,
    explanation:
      'Slicing text[1:5] starts at index 1 ("l") and stops before index 5 ("i"), giving indices 1, 2, 3, 4: "lymp".',
  },
  {
    id: 'cc-m4',
    difficulty: 'medium',
    topic: 'Lists',
    code: `nums = [10, 20, 30, 40]
nums.append(50)
print(nums[-2])`,
    options: ['30', '40', '50', '20'],
    correctIndex: 1,
    explanation:
      'After append(50), nums is [10, 20, 30, 40, 50]. Negative index -1 is the last item (50), so -2 is 40.',
  },
  {
    id: 'cc-m5',
    difficulty: 'medium',
    topic: 'If-Else',
    code: `points = 75
if points >= 90:
    grade = "A"
elif points >= 70:
    grade = "B"
elif points >= 50:
    grade = "C"
else:
    grade = "D"
print(grade)`,
    options: ['A', 'B', 'C', 'B C'],
    correctIndex: 1,
    explanation:
      'Python picks the first matching branch in an if/elif chain. 75 >= 70 is True, so grade becomes "B" and later elifs are skipped.',
  },
  {
    id: 'cc-m6',
    difficulty: 'medium',
    topic: 'Loops',
    code: `count = 0
for ch in "banana":
    if ch == "a":
        count += 1
print(count)`,
    options: ['2', '3', '6', '1'],
    correctIndex: 1,
    explanation:
      'The loop checks every letter in "banana". The letter "a" appears 3 times (at indices 1, 3, and 5).',
  },
  {
    id: 'cc-m7',
    difficulty: 'medium',
    topic: 'Comparisons',
    code: `x = 7
print(3 < x < 10)`,
    options: ['True', 'False', '7', 'Error'],
    correctIndex: 0,
    explanation:
      'Python supports chained comparisons! 3 < 7 < 10 means (3 < 7) and (7 < 10), which is True.',
  },
  {
    id: 'cc-m8',
    difficulty: 'medium',
    topic: 'Logical Operators',
    code: `a = False
b = True
c = False
print(a or b and c)`,
    options: ['True', 'False', 'None', 'Error'],
    correctIndex: 1,
    explanation:
      'In Python, "and" has higher precedence than "or". So b and c runs first (True and False = False), then False or False = False.',
  },

  // HARD (8)
  {
    id: 'cc-h1',
    difficulty: 'hard',
    topic: 'Lists',
    code: `a = [1, 2, 3]
b = a
b.append(4)
print(len(a))`,
    options: ['3', '4', '7', 'Error'],
    correctIndex: 1,
    explanation:
      'Lists are mutable! b = a makes both names point to the same list object in memory, so appending 4 via b makes a have length 4.',
  },
  {
    id: 'cc-h2',
    difficulty: 'hard',
    topic: 'Loops',
    code: `n = 1
while n < 10:
    n = n * 2
print(n)`,
    options: ['8', '10', '16', '32'],
    correctIndex: 2,
    explanation:
      'n doubles each step: 1 -> 2 -> 4 -> 8 -> 16. At 16, n < 10 is False, so the loop exits and prints 16.',
  },
  {
    id: 'cc-h3',
    difficulty: 'hard',
    topic: 'Strings',
    code: `word = "PYTHON"
print(word[::-2])`,
    options: ['NHY', 'NOH', 'PTO', 'YHN'],
    correctIndex: 0,
    explanation:
      'A step of -2 walks backward by 2 characters starting from the end: "N" (index 5), "H" (3), "Y" (1) -> "NHY".',
  },
  {
    id: 'cc-h4',
    difficulty: 'hard',
    topic: 'Loops',
    code: `res = 0
for i in range(5):
    if i == 3:
        break
    res += i
print(res)`,
    options: ['3', '6', '10', '4'],
    correctIndex: 0,
    explanation:
      'i takes 0, 1, 2 (res becomes 0 + 1 + 2 = 3). When i reaches 3, break stops the loop immediately before adding 3.',
  },
  {
    id: 'cc-h5',
    difficulty: 'hard',
    topic: 'Lists',
    code: `grid = [[1, 2], [3, 4], [5, 6]]
print(grid[1][0] + grid[2][1])`,
    options: ['8', '9', '7', '10'],
    correctIndex: 1,
    explanation:
      'grid[1] is [3, 4] so grid[1][0] is 3. grid[2] is [5, 6] so grid[2][1] is 6. 3 + 6 = 9.',
  },
  {
    id: 'cc-h6',
    difficulty: 'hard',
    topic: 'If-Else',
    code: `nums = [2, 5, 8, 11]
out = []
for x in nums:
    if x % 2 == 0:
        out.append(x // 2)
print(out)`,
    options: ['[1, 4]', '[2, 8]', '[1, 2, 4, 5]', '[4, 16]'],
    correctIndex: 0,
    explanation:
      'Only even numbers (x % 2 == 0) enter the if block: 2 // 2 = 1 and 8 // 2 = 4, producing [1, 4].',
  },
  {
    id: 'cc-h7',
    difficulty: 'hard',
    topic: 'Logical Operators',
    code: `name = ""
display = name or "Guest"
print(display)`,
    options: ['""', 'Guest', 'True', 'False'],
    correctIndex: 1,
    explanation:
      'An empty string "" is falsy in Python. With "or", Python returns the first truthy value, which is "Guest".',
  },
  {
    id: 'cc-h8',
    difficulty: 'hard',
    topic: 'Arithmetic',
    code: `a, b = 5, 2
a, b = b, a + b
print(a, b)`,
    options: ['2 7', '2 4', '5 7', '7 2'],
    correctIndex: 0,
    explanation:
      'Python evaluates the entire right side before assigning! b is 2 and a + b is 5 + 2 = 7, so a becomes 2 and b becomes 7.',
  },
];
