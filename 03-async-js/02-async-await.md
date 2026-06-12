# Async / Await (Node.js & JavaScript)

## What is Async?

`async` makes a function return a Promise.

```js
async function getData() {
  return "Hello";
}
```

Equivalent to:

```js
function getData() {
  return Promise.resolve("Hello");
}
```

---

## What is Await?

`await` pauses the execution of the current async function until a Promise settles (resolves/rejects).

```js
const data = await fs.readFile("file.txt", "utf8");
```

Meaning:

1. Start reading file.
2. Pause current async function.
3. Wait for Promise to resolve.
4. Continue execution.

---

## Important

`await` pauses ONLY the current async function.

It does NOT stop:

- Node.js
- Event Loop
- Timers
- HTTP Requests
- Other async operations

---

## Example

```js
console.log("Start");

const data = await fs.readFile("file.txt", "utf8");

console.log("End");
```

Execution:

```text
Start
↓
Read file
↓
Wait
↓
End
```

---

## Sequential Execution

```js
const data1 = await fs.readFile("file1.txt");
const data2 = await fs.readFile("file2.txt");
const data3 = await fs.readFile("file3.txt");
```

Execution:

```text
file1 → wait
file2 → wait
file3 → wait
```

Total Time:

```text
t1 + t2 + t3
```

Use when tasks depend on each other.

---

## Parallel Execution

```js
const p1 = fs.readFile("file1.txt");
const p2 = fs.readFile("file2.txt");
const p3 = fs.readFile("file3.txt");

const [data1, data2, data3] = await Promise.all([p1, p2, p3]);
```

Execution:

```text
file1 ──┐
file2 ──┼──> wait for all
file3 ──┘
```

Total Time:

```text
max(t1, t2, t3)
```

Use when tasks are independent.

---

## Interview Questions

### Does await block Node.js?

❌ No

It pauses only the current async function.

### Does code after await run immediately?

❌ No

It runs only after the Promise settles.

### Can await be used outside async functions?

❌ No (except top-level await in ES Modules).

### Does async always return a Promise?

✅ Yes

### Multiple awaits execute?

✅ Sequentially.

### How to run multiple async tasks together?

✅ Promise.all()

---

## Mental Model

```text
async = Function returns a Promise

await = Pause current async function until Promise settles

Promise.all() = Run multiple async tasks in parallel
```

---

## One-Line Definition

Async/Await is syntactic sugar over Promises that makes asynchronous code look synchronous while keeping Node.js non-blocking.
