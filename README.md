## Lifting State Up in React (Simple Explanation)

**Lifting state up** means:

> Moving state from a child component to a parent component so that multiple child components can share the same data.

---

## Why do we need it?

In React, each component has its own state. But sometimes:

* Two or more components need the same data
* You want them to stay in sync

So instead of keeping separate states, you “lift” the state to their **common parent**.

---

## Simple Example

### Without lifting state (problem)

```text
Child A (Input A) → has its own state
Child B (Input B) → has its own state
```

If you type in one, the other doesn’t know about it.

---

### With lifting state up (solution)

```text
        Parent (holds state)
           /        \
     Child A      Child B
```

Now both children share the same data from the parent.

---

## Real Code Example

### ❌ Without lifting state

Each input manages its own value:

```jsx
function InputA() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

function InputB() {
  const [text, setText] = useState("");
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}
```

These two inputs are **not connected**.

---

## ✅ With Lifting State Up

We move the state to the parent:

### Parent Component

```jsx
import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  return (
    <>
      <InputA text={text} setText={setText} />
      <InputB text={text} setText={setText} />
    </>
  );
}
```

---

### Child A

```jsx
function InputA({ text, setText }) {
  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Input A"
    />
  );
}
```

---

### Child B

```jsx
function InputB({ text, setText }) {
  return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Input B"
    />
  );
}
```

---

## What happens now?

If you type in Input A:

```text
Input A: Hello
Input B: Hello
```

If you type in Input B:

```text
Input A: React
Input B: React
```

Both stay in sync because they share the same state.

---

## Simple analogy

Think of it like a WhatsApp group:

* Without lifting state → each person has their own message (no sharing)
* With lifting state → group chat (everyone sees the same message)

---

## When should you use it?

Use lifting state up when:

* Multiple components need the same data
* You want data to stay synchronized
* One component needs to control another

---

## One-line summary

**Lifting state up means moving state to the nearest common parent so multiple child components can share and sync the same data.**
