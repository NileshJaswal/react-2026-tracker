export const PHASES = [
  {
    id: 1,
    title: "Phase 1: Exhaustive Modern JS Masterclass (14 Days)",
    days: "Days 1 - 14",
    color: "#3b82f6",
    badge: "JS Core Foundations",
    description: "2-Week Intensive JS Masterclass: Scopes, Memory, Arrow Functions, Destructuring, Array Reducers, Event Loop, Promises, AbortController & Stale Closures."
  },
  {
    id: 2,
    title: "Phase 2: React 19 Core, Actions, Compiler & Concurrent UI",
    days: "Days 15 - 28",
    color: "#8b5cf6",
    badge: "React 19 Core & Advanced",
    description: "JSX Engine, `useState`, direct `ref` props, `useEffect`, React 19 Actions (`useActionState`), `useOptimistic`, `use()`, and React Compiler."
  },
  {
    id: 3,
    title: "Phase 3: Routing, Server State & Client Stores",
    days: "Days 29 - 42",
    color: "#ec4899",
    badge: "Ecosystem & State",
    description: "Integrate TanStack Router / React Router v7, TanStack Query v5, Zustand global stores, and Zod schema validation."
  },
  {
    id: 4,
    title: "Phase 4: Full-Stack React & Server Components (RSC)",
    days: "Days 43 - 56",
    color: "#10b981",
    badge: "Full-Stack RSC",
    description: "Architect Next.js 15+ App Router apps, React Server Components, Database integration with Drizzle ORM, and Authentication."
  },
  {
    id: 5,
    title: "Phase 5: Testing, Optimization & Capstone Project",
    days: "Days 57 - 70",
    color: "#f59e0b",
    badge: "Production & Capstone",
    description: "Write Vitest & Playwright test suites, profile Web Vitals & bundle size, build and deploy a full-stack production capstone."
  }
];

export const ROADMAP_DAYS = [
  // EXHAUSTIVE 14-DAY JS MASTERCLASS (DAYS 1-14)
  {
    day: 1,
    phase: 1,
    title: "JS Masterclass Day 1: Scopes, Hoisting, TDZ & Memory Model",
    summary: "Exhaustive deep dive into block scope vs function scope, variable hoisting mechanics, Temporal Dead Zone (TDZ), and Stack vs Heap memory allocation.",
    topics: ["var vs let vs const", "Block Scope vs Lexical Scope", "Hoisting & TDZ", "Stack vs Heap Memory", "Referential Equality (=== vs Object.is)"],
    keyConcept: "React state immutability relies directly on understanding Reference types. Mutating object properties in place breaks React re-renders because React checks object memory references!",
    codeSnippet: `// 1. Primitive Copy (Stack) vs Reference Memory (Heap)
let primitiveA = 10;
let primitiveB = primitiveA; // Value 10 copied
primitiveB = 20; // primitiveA remains 10!

const refUserA = { id: 1, name: "Alex" };
const refUserB = refUserA; // Points to identical Heap memory address!
refUserB.name = "Jordan"; // ⚠️ Mutates refUserA too!

// 2. Referential Equality Checks (React Re-render Core)
console.log(refUserA === refUserB); // true! (React skips render)

// ✅ Correct Immutable Copy for React state:
const updatedUser = { ...refUserA, name: "Jordan" };
console.log(refUserA === updatedUser); // false! (React triggers re-render)`,
    practiceTask: "Create 3 code examples demonstrating primitive copy, reference mutation trap, and immutable shallow copying.",
    estimatedTime: "2 Hours"
  },
  {
    day: 2,
    phase: 1,
    title: "JS Masterclass Day 2: Functions, Execution Context & Pure Functions",
    summary: "Master Function Declarations vs Expressions vs Arrow Functions, lexical `this` binding, implicit returns, first-class functions, and Pure Functions.",
    topics: ["Function Declarations vs Expressions", "Arrow Function syntax & implicit return", "Lexical 'this' binding", "First-Class Functions & Callbacks", "Pure Functions & Determinism"],
    keyConcept: "React components are pure JavaScript functions! A pure function given the same props must always return the exact same JSX without side effects.",
    codeSnippet: `// 1. Traditional vs Arrow Function Implicit Return
const add = (a, b) => a + b;
const createUser = (id, name) => ({ id, name }); // Returning object literal requires ()

// 2. Pure Function (Deterministic & Zero Side Effects)
function calculateTotal(price, taxRate) {
  return price + (price * taxRate); // Pure!
}

// ❌ Impure Function (Depends on or mutates external state)
let globalTax = 0.08;
function calculateImpureTotal(price) {
  return price + (price * globalTax); // Impure! External dependency
}`,
    practiceTask: "Refactor 3 impure functions into pure functions that rely strictly on passed parameters.",
    estimatedTime: "2 Hours"
  },
  {
    day: 3,
    phase: 1,
    title: "JS Masterclass Day 3: Destructuring & Rest/Spread Masterclass",
    summary: "Master nested object and array destructuring, variable renaming, default fallback values, and the Rest/Spread operators (`...`).",
    topics: ["Nested Object Destructuring", "Array Destructuring", "Prop Renaming `key: newName`", "Default Values in Destructuring", "Rest Parameters (`...rest`) & Spread (`...spread`)"],
    keyConcept: "React component props and hook return tuples (`[state, setState]`) use destructuring extensively for clean, readable code.",
    codeSnippet: `const response = {
  data: {
    user: { id: 101, name: "Sarah", role: "admin" }
  },
  status: 200
};

// 1. Nested Destructuring with Renaming & Defaults
const {
  data: { user: { name: userName, status: userStatus = "active" } },
  status
} = response;

// 2. Rest/Spread in Props Composition
const baseProps = { variant: "primary", disabled: false };
const buttonProps = { ...baseProps, onClick: () => console.log("Clicked!") };
const { variant, ...remainingDOMProps } = buttonProps;`,
    practiceTask: "Destructure a complex nested API response object in a single statement with default fallbacks.",
    estimatedTime: "2 Hours"
  },
  {
    day: 4,
    phase: 1,
    title: "JS Masterclass Day 4: Modern Operators (`?.`, `??`, `&&`, `||`, `??=`)",
    summary: "Master Optional Chaining (`?.`), Nullish Coalescing (`??`), Short-circuit evaluation (`&&`, `||`), and Logical Assignment operators.",
    topics: ["Optional Chaining (`?.`)", "Nullish Coalescing (`??`) vs Logical OR (`||`)", "Short-circuit evaluation in JSX", "Logical Assignment (`??=`, `||=`)"],
    keyConcept: "Use `??` instead of `||` when valid falsy values like `0`, `''`, or `false` should NOT trigger default fallbacks!",
    codeSnippet: `const settings = { score: 0, title: "", theme: null };

// ⚠️ Bug with ||: 0 and "" are treated as falsy!
const userScoreFaulty = settings.score || 100; // Result: 100 ❌
const userTitleFaulty = settings.title || "Untitled"; // Result: "Untitled" ❌

// ✅ Correct with Nullish Coalescing (??): Checks ONLY for null or undefined!
const userScoreCorrect = settings.score ?? 100; // Result: 0 ✅
const userTitleCorrect = settings.title ?? "Untitled"; // Result: "" ✅
const userTheme = settings.theme ?? "dark"; // Result: "dark" ✅

// Optional Chaining with function & array call
const firstTag = settings.tags?.[0];
const searchResult = settings.search?.();`,
    practiceTask: "Fix 3 conditional rendering bugs caused by using `||` instead of `??` with `0` and empty strings.",
    estimatedTime: "2 Hours"
  },
  {
    day: 5,
    phase: 1,
    title: "JS Masterclass Day 5: Non-Mutating Array Transformations (`map`, `filter`, `find`)",
    summary: "Master essential non-mutating array transformation methods used constantly in React list rendering and state updates.",
    topics: ["Array.prototype.map()", "Array.prototype.filter()", "Array.prototype.find() & findIndex()", "Array.prototype.some() & every()"],
    keyConcept: "React lists require `.map()`. State deletion requires `.filter()`. State updates require `.map()`. Never mutate arrays with `.splice()` or `.push()`!",
    codeSnippet: `const todos = [
  { id: 1, text: "Learn Modern JS", completed: true },
  { id: 2, text: "Learn React 19", completed: false },
  { id: 3, text: "Build SaaS App", completed: false }
];

// 1. Transforming (Map to JSX-like objects)
const todoLabels = todos.map(t => \`\${t.text} (\${t.completed ? '✓' : '⏳'})\`);

// 2. Filtering (Remove completed items immutably)
const activeTodos = todos.filter(t => !t.completed);

// 3. Toggle single item state immutably (Map pattern)
const updatedTodos = todos.map(t => 
  t.id === 2 ? { ...t, completed: true } : t
);`,
    practiceTask: "Implement array add, remove, and item toggle functions immutably using `filter` and `map`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 6,
    phase: 1,
    title: "JS Masterclass Day 6: Advanced Array Aggregation (`reduce`, `flat`, `toSorted`)",
    summary: "Master complex data aggregations with `reduce()`, array flattening (`flat()`), and modern ES2023 non-mutating array helpers (`toSorted`, `toReversed`).",
    topics: ["Array.prototype.reduce() accumulator pattern", "Grouping & indexing with reduce", "flat() & flatMap()", "ES2023 non-mutating sort (`toSorted()`)"],
    keyConcept: "Use `reduce()` to aggregate shopping cart totals or transform flat arrays into grouped category objects.",
    codeSnippet: `const cart = [
  { id: 'a', name: 'Laptop', price: 1000, qty: 1, category: 'tech' },
  { id: 'b', name: 'Mouse', price: 50, qty: 2, category: 'tech' },
  { id: 'c', name: 'Desk', price: 300, qty: 1, category: 'office' }
];

// 1. Accumulate total cart price
const totalCost = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

// 2. Group items by category into object map
const groupedByCategory = cart.reduce((acc, item) => {
  const cat = item.category;
  if (!acc[cat]) acc[cat] = [];
  acc[cat].push(item);
  return acc;
}, {});

// 3. ES2023 Non-mutating Sort (Safe for React state!)
const sortedByPrice = cart.toSorted((a, b) => b.price - a.price);`,
    practiceTask: "Use `reduce()` to group a list of transactions by status ('pending', 'approved', 'rejected') and compute totals.",
    estimatedTime: "2 Hours"
  },
  {
    day: 7,
    phase: 1,
    title: "JS Masterclass Day 7: Object Utilities & Deep Immutability Patterns",
    summary: "Master `Object` utility methods, dynamic key accessor patterns, shallow copying, and deep cloning with `structuredClone()`.",
    topics: ["Object.keys(), Object.values(), Object.entries()", "Object.fromEntries()", "Shallow vs Deep Copy", "structuredClone() API", "Object.freeze()"],
    keyConcept: "Updating deeply nested React state requires spreading objects at every level of nesting to preserve immutability.",
    codeSnippet: `const appConfig = {
  theme: "dark",
  user: {
    profile: { name: "Alex", email: "alex@example.com" },
    permissions: ["read", "write"]
  }
};

// 1. Immutable Nested Update (Manual spread at every level)
const updatedConfig = {
  ...appConfig,
  user: {
    ...appConfig.user,
    profile: {
      ...appConfig.user.profile,
      name: "Alexander" // Updated deep property!
    }
  }
};

// 2. Native Deep Copy using structuredClone API
const deepCopy = structuredClone(appConfig);
deepCopy.user.profile.name = "Alexander";`,
    practiceTask: "Write a utility function that immutably updates a deeply nested object property dynamically by key path.",
    estimatedTime: "2 Hours"
  },
  {
    day: 8,
    phase: 1,
    title: "JS Masterclass Day 8: Engine Architecture, Call Stack & Event Loop",
    summary: "Understand single-threaded JavaScript execution, the Call Stack, Web APIs, Microtask Queue (Promises) vs Macrotask Queue (Timers), and the Event Loop.",
    topics: ["Call Stack & Memory Stack", "Web APIs environment", "Microtask Queue (Promises) vs Macrotask Queue (setTimeout)", "Event Loop execution cycle"],
    keyConcept: "Microtasks (Promise callbacks) execute immediately after the current task finishes, BEFORE any macrotask (setTimeout/setInterval) can run!",
    codeSnippet: `console.log("1: Synchronous Task");

setTimeout(() => {
  console.log("4: Macrotask (setTimeout 0ms)");
}, 0);

Promise.resolve().then(() => {
  console.log("3: Microtask 1 (Promise.then)");
}).then(() => {
  console.log("3b: Microtask 2 (Chained Promise)");
});

console.log("2: Synchronous Task");

// Execution Order: 1 -> 2 -> 3 -> 3b -> 4`,
    practiceTask: "Create a code experiment testing execution order across `Promise.resolve()`, `setTimeout()`, and `queueMicrotask()`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 9,
    phase: 1,
    title: "JS Masterclass Day 9: Promises Masterclass & Parallel Combinators",
    summary: "Master Promise creation, state transitions (Pending/Fulfilled/Rejected), error handling, and running tasks in parallel with `Promise.all` & `Promise.allSettled`.",
    topics: ["new Promise((resolve, reject) => {})", ".then(), .catch(), .finally()", "Promise.all() vs Promise.allSettled()", "Promise.race() & Promise.any()"],
    keyConcept: "Use `Promise.all()` to execute independent async API calls concurrently instead of sequentially awaiting them one by one.",
    codeSnippet: `// Sequential (Slow): 2s + 2s = 4s total
// Parallel (Fast): max(2s, 2s) = 2s total!
async function loadAppData() {
  try {
    const [usersRes, productsRes] = await Promise.all([
      fetch('/api/users'),
      fetch('/api/products')
    ]);
    const users = await usersRes.json();
    const products = await productsRes.json();
    return { users, products };
  } catch (err) {
    console.error("Failed to load initial app data:", err);
  }
}`,
    practiceTask: "Write a helper using `Promise.allSettled` to fetch 4 mock APIs where some fail without throwing a top-level error.",
    estimatedTime: "2 Hours"
  },
  {
    day: 10,
    phase: 1,
    title: "JS Masterclass Day 10: Async/Await Architecture & Fetch API Validation",
    summary: "Write clean async code with `async/await`, handle HTTP status codes, process response bodies, and handle errors robustly with `try/catch/finally`.",
    topics: ["async/await keyword mechanics", "HTTP status code validation (`res.ok`)", "JSON body parsing", "Error handling best practices"],
    keyConcept: "Always check `res.ok` after `fetch()`. The `fetch` API does NOT reject on 404 or 500 status codes; it only rejects on network failure!",
    codeSnippet: `async function fetchUserData(userId) {
  try {
    const res = await fetch(\`https://api.example.com/users/\${userId}\`);
    
    // ⚠️ Mandatory check! Fetch does NOT throw on 404/500!
    if (!res.ok) {
      throw new Error(\`HTTP Error \${res.status}: \${res.statusText}\`);
    }

    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return { success: false, error: error.message };
  }
}`,
    practiceTask: "Write a reusable typed fetch wrapper that validates `res.ok` and parses JSON automatically with error handling.",
    estimatedTime: "2 Hours"
  },
  {
    day: 11,
    phase: 1,
    title: "JS Masterclass Day 11: Request Cancellation with `AbortController`",
    summary: "Master canceling pending HTTP requests using `AbortController` and `AbortSignal` to prevent async race conditions in user interfaces.",
    topics: ["AbortController & AbortSignal", "Canceling stale HTTP requests", "Preventing race conditions", "Handling AbortError"],
    keyConcept: "When a user types quickly in a search bar, previous uncompleted search requests must be canceled using `AbortController` so stale responses don't overwrite fresh results!",
    codeSnippet: `let activeController = null;

async function searchProducts(query) {
  // Cancel previous pending request if user typed again!
  if (activeController) {
    activeController.abort();
  }

  activeController = new AbortController();

  try {
    const res = await fetch(\`/api/search?q=\${query}\`, {
      signal: activeController.signal
    });
    const data = await res.json();
    console.log("Search Results:", data);
  } catch (err) {
    if (err.name === 'AbortError') {
      console.log("Previous request canceled successfully.");
    } else {
      console.error("Search failed:", err);
    }
  }
}`,
    practiceTask: "Build an auto-completing search input in vanilla JS that cancels previous pending requests on every keystroke.",
    estimatedTime: "2 Hours"
  },
  {
    day: 12,
    phase: 1,
    title: "JS Masterclass Day 12: Closures, Lexical Scope & Stale Closures (The #1 React Trap!)",
    summary: "Exhaustive deep dive into Closures, Scope Chains, and how Stale Closures occur in event handlers, timers, and React `useEffect` / `useCallback` hooks.",
    topics: ["Lexical Scope & Scope Chain", "Closure mechanics", "Stale Closure memory trap", "Fixing stale closures"],
    keyConcept: "A closure captures variables from its outer lexical environment at creation time. If a closure isn't recreated when those variables update, it reads stale values!",
    codeSnippet: `// Stale Closure Trap Example:
function createStaleTimer() {
  let count = 0;

  setInterval(() => {
    // ⚠️ Stale Closure! If count updates externally, 
    // this closure locked the initial reference of count (0)!
    console.log("Count inside timer:", count);
  }, 1000);

  return () => { count++; };
}

// ✅ Fix: Use getter functions or functional updates to read fresh value!
function createFreshCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    getFreshCount: () => count // Always reads live count!
  };
}`,
    practiceTask: "Demonstrate a stale closure in a timer callback and implement 2 distinct patterns to fix it.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 13,
    phase: 1,
    title: "JS Masterclass Day 13: DOM Events, Propagation & Event Delegation",
    summary: "Understand native DOM event propagation (Capturing -> Target -> Bubbling), event listeners, `preventDefault()`, `stopPropagation()`, and Event Delegation.",
    topics: ["Event Listener lifecycle", "Capturing vs Bubbling phases", "e.target vs e.currentTarget", "Event Delegation pattern", "FormData API"],
    keyConcept: "React uses Event Delegation at the root container level for synthetic event performance. Understanding DOM event bubbling explains how React handles events.",
    codeSnippet: `// Event Delegation: Attaching 1 event listener to parent container
const tableBody = document.querySelector('#data-table-body');

tableBody.addEventListener('click', (event) => {
  // Identify exact child target that triggered the event!
  const target = event.target;
  
  if (target.matches('.btn-delete')) {
    const rowId = target.dataset.id;
    console.log("Delete row ID:", rowId);
  } else if (target.matches('.btn-edit')) {
    console.log("Edit row");
  }
});`,
    practiceTask: "Build a dynamic table with add/delete row buttons handled by a single parent event delegation listener.",
    estimatedTime: "2 Hours"
  },
  {
    day: 14,
    phase: 1,
    title: "JS Masterclass Day 14: ES Collections (`Set`, `Map`) & JS Utility Library Milestone",
    summary: "Master modern ES collections (`Set` for unique items, `Map` for key-value pairs) and build a complete functional JavaScript utility library.",
    topics: ["Set collection (add, delete, has, size)", "Map collection vs Object", "Building a functional utility library", "Phase 1 Milestone project"],
    keyConcept: "`Set` is perfect for managing selection states, tag filtering, and deduplication in React applications.",
    codeSnippet: `// Set for deduplication & selection tracking
const tags = new Set(['react', 'javascript']);
tags.add('react'); // Duplicates ignored!
console.log(tags.has('javascript')); // true (O(1) lookup speed!)

// Map for non-string key indexing
const userMap = new Map();
const userKey = { id: 101 };
userMap.set(userKey, { name: "Alex", role: "Developer" });
console.log(userMap.get(userKey));`,
    practiceTask: "Build and test a reusable JS functional utility module (`arrayHelpers.js`, `objectHelpers.js`, `asyncHelpers.js`).",
    estimatedTime: "3 Hours"
  },

  // REACT 19 CORE & ADVANCED (DAYS 15-28)
  {
    day: 15,
    phase: 2,
    title: "React 19 Component Anatomy & JSX Engine",
    summary: "Transition into React 19! Understand how JSX compiles down to JavaScript function calls and how components construct Virtual DOM trees.",
    topics: ["JSX Expressions", "Fragment syntax (<>...</>)", "Children prop pattern", "Component tree rendering"],
    keyConcept: "JSX is syntactical sugar for React component calls (`jsxDEV` / `jsxs`).",
    codeSnippet: `function Layout({ header, sidebar, children }) {
  return (
    <div className="layout-grid">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{children}</main>
    </div>
  );
}`,
    practiceTask: "Build a multi-slot Layout component accepting `header`, `sidebar`, and `children` props.",
    estimatedTime: "2 Hours"
  },
  {
    day: 16,
    phase: 2,
    title: "Conditional & List Rendering with `key` Mechanics",
    summary: "Learn how React tracks dynamic list items using keys and conditionally renders components efficiently.",
    topics: ["Ternary & Short-circuit (&&) rendering", "Array.prototype.map in JSX", "The role of `key` prop in reconciliation"],
    keyConcept: "The `key` prop must be stable, unique, and predictable across renders so React can identify moved, added, or removed items.",
    codeSnippet: `function TodoList({ todos, onDelete }) {
  if (todos.length === 0) return <p>No tasks remaining! 🎉</p>;

  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span>{todo.title}</span>
          <button onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}`,
    practiceTask: "Demonstrate why using array index vs stable ID as a key affects input state when items are reordered.",
    estimatedTime: "2 Hours"
  },
  {
    day: 17,
    phase: 2,
    title: "React State Core (`useState` & State Batching)",
    summary: "Deep dive into `useState`, functional state updates, state batching behavior in React 19, and initial state lazy evaluation.",
    topics: ["useState hook syntax", "Updater functions `setCount(prev => prev + 1)`", "Automatic Batching in React 19"],
    keyConcept: "State updates trigger component re-renders. Use functional updaters when the next state depends on previous state.",
    codeSnippet: `function Counter() {
  const [count, setCount] = useState(0);

  const incrementTriple = () => {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  };

  return <button onClick={incrementTriple}>Count: {count}</button>;
}`,
    practiceTask: "Build an interactive counter app with undo history functionality using `useState`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 18,
    phase: 2,
    title: "Form Input Handling (Controlled vs Uncontrolled)",
    summary: "Learn how to manage form state in React using controlled inputs vs uncontrolled inputs with refs.",
    topics: ["Controlled inputs (`value` + `onChange`)", "Uncontrolled inputs (`defaultValue` + `ref`)", "Multi-input form handler pattern"],
    keyConcept: "Controlled components hold form state in React; uncontrolled components leave state in the native DOM.",
    codeSnippet: `function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={e => { e.preventDefault(); console.log(form); }}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
    </form>
  );
}`,
    practiceTask: "Build a controlled signup form with real-time field validation messages.",
    estimatedTime: "2 Hours"
  },
  {
    day: 19,
    phase: 2,
    title: "React 19 Ref Breakthrough (`ref` as a Prop)",
    summary: "Understand the React 19 enhancement where `ref` is now passed directly as a standard prop, making `forwardRef` obsolete!",
    topics: ["useRef for persistent mutable values", "DOM node references", "React 19 direct `ref` prop feature"],
    keyConcept: "In React 19, `forwardRef` is deprecated! You can pass `ref` as a normal prop directly to custom components.",
    codeSnippet: `function CustomInput({ label, ref, ...props }) {
  return (
    <label>
      {label}
      <input ref={ref} {...props} className="styled-input" />
    </label>
  );
}

function Parent() {
  const inputRef = useRef(null);
  return <CustomInput ref={inputRef} label="Username" />;
}`,
    practiceTask: "Create an auto-focusing multi-field OTP code input using React 19 direct `ref` props.",
    estimatedTime: "2 Hours"
  },
  {
    day: 20,
    phase: 2,
    title: "React Lifecycle & `useEffect` Demystified",
    summary: "Master `useEffect` for synchronizing with external systems, understanding dependency arrays, and cleanup functions.",
    topics: ["Mount, Update, Unmount lifecycle mental model", "Dependency array rules", "Cleanup function execution"],
    keyConcept: "Effects are for synchronization with non-React systems (DOM, timers, WebSockets, network), NOT for calculating state updates.",
    codeSnippet: `function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => setSeconds(prev => prev + 1), 1000);
    return () => clearInterval(timerId);
  }, []);

  return <p>Elapsed Time: {seconds}s</p>;
}`,
    practiceTask: "Build a window resize listener hook component that cleans up event listeners properly on unmount.",
    estimatedTime: "2 Hours"
  },
  {
    day: 21,
    phase: 2,
    title: "React 19 Actions API (`useActionState`)",
    summary: "Learn how React 19 introduces native form action handlers with `useActionState` to automate async pending states and error returns.",
    topics: ["React 19 `<form action={fn}>` concept", "useActionState hook signature", "Handling async action state"],
    keyConcept: "`useActionState` handles pending transition states, payload management, and error returns automatically without manual `setLoading` boilerplate.",
    codeSnippet: `import { useActionState } from 'react';

async function updateUsername(previousState, formData) {
  const newName = formData.get("username");
  const res = await apiUpdateUser(newName);
  if (!res.ok) return { error: "Failed to update" };
  return { success: true, name: newName };
}

function ProfileForm() {
  const [state, formAction, isPending] = useActionState(updateUsername, null);

  return (
    <form action={formAction}>
      <input name="username" disabled={isPending} />
      <button type="submit" disabled={isPending}>
        {isPending ? 'Saving...' : 'Save Profile'}
      </button>
      {state?.error && <p>{state.error}</p>}
    </form>
  );
}`,
    practiceTask: "Implement a user profile update form using React 19 `useActionState`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 22,
    phase: 2,
    title: "React 19 `useFormStatus` & Action Sub-components",
    summary: "Discover how child form components read the parent form's pending state without prop drilling using `useFormStatus`.",
    topics: ["useFormStatus hook", "Form Submit button design pattern", "Decoupling pending state"],
    keyConcept: "`useFormStatus` returns status info (pending, data, method, action) for the parent `<form>` element automatically.",
    codeSnippet: `import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit Order'}
    </button>
  );
}`,
    practiceTask: "Create a reusable `<SubmitButton />` component using `useFormStatus` inside nested forms.",
    estimatedTime: "1.5 Hours"
  },
  {
    day: 23,
    phase: 2,
    title: "React 19 Optimistic Updates with `useOptimistic`!",
    summary: "Provide instant UI feedback to users while async server actions execute in the background using `useOptimistic`.",
    topics: ["Optimistic UI design pattern", "useOptimistic hook syntax", "Rollback on server rejection"],
    keyConcept: "`useOptimistic` temporarily displays updated state immediately during async action execution, automatically reverting if the action fails.",
    codeSnippet: `import { useOptimistic } from 'react';

function LikeButton({ likes, onLikeAction }) {
  const [optimisticLikes, setOptimisticLikes] = useOptimistic(
    likes,
    (current, amount) => current + amount
  );

  async function handleLike() {
    setOptimisticLikes(1);
    await onLikeAction();
  }

  return <button onClick={handleLike}>❤️ {optimisticLikes} Likes</button>;
}`,
    practiceTask: "Build an interactive Comment Like/Dislike feed using `useOptimistic`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 24,
    phase: 2,
    title: "React 19 `use()` Hook & Promise Suspense",
    summary: "Master the revolutionary `use()` hook that allows reading Promises and Context conditionally inside render loops with `<Suspense>`.",
    topics: ["use(Promise) API", "use(Context) conditional reading", "<Suspense> fallback boundaries"],
    keyConcept: "Unlike standard hooks, `use()` can be called conditionally and inside loops! It integrates seamlessly with Suspense.",
    codeSnippet: `import { use, Suspense } from 'react';

function UserDetails({ userPromise }) {
  const user = use(userPromise);
  return <h3>User: {user.name}</h3>;
}

export function Page({ userPromise }) {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails userPromise={userPromise} />
    </Suspense>
  );
}`,
    practiceTask: "Build a user card component that receives a fetch Promise and unwraps it with React 19 `use()`.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 25,
    phase: 2,
    title: "React Concurrent UI (`useTransition` & `useDeferredValue`)",
    summary: "Keep your user interfaces responsive during heavy computations by marking state updates as non-blocking transitions.",
    topics: ["Urgent vs Non-urgent state updates", "useTransition hook & startTransition", "useDeferredValue hook"],
    keyConcept: "Transitions tell React that a state update can be interrupted by user input (typing, clicking) to keep the frame rate high.",
    codeSnippet: `function SearchPage() {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    startTransition(() => {
      setResults(filterHeavyList(value));
    });
  };

  return (
    <div>
      <input value={query} onChange={handleChange} />
      {isPending && <span>Updating...</span>}
      <HeavyList items={results} />
    </div>
  );
}`,
    practiceTask: "Build a filterable data table with 5,000 items and benchmark responsiveness with `useTransition`.",
    estimatedTime: "2 Hours"
  },
  {
    day: 26,
    phase: 2,
    title: "React Compiler (Forget) & Auto-Memoization Architecture",
    summary: "Understand how the official React Compiler automatically memoizes components, props, and hooks, eliminating manual `useMemo` / `useCallback` boilerplate.",
    topics: ["React Compiler auto-memoization rules", "When manual `useMemo` / `useCallback` are obsolete", "Profiling component renders"],
    keyConcept: "The React Compiler transforms raw component code at build time to automatically optimize re-renders based on JavaScript semantics.",
    codeSnippet: `function AnalyticsCard({ data, filterId }) {
  const filtered = data.filter(item => item.categoryId === filterId);
  return <ChartData points={filtered} />;
}`,
    practiceTask: "Inspect component rendering behavior with React DevTools and compare manual vs compiler-assisted render counts.",
    estimatedTime: "2 Hours"
  },
  {
    day: 27,
    phase: 2,
    title: "Advanced Component Patterns: Compound Components & Slots",
    summary: "Master Compound Components (`<Tabs>`, `<Accordion>`) and Polymorphic components accepting an `as` prop.",
    topics: ["Compound Components pattern", "Implicit state sharing via Context", "Polymorphic `as` prop"],
    keyConcept: "Compound components provide an expressive, declarative JSX API for consumers while encapsulating internal state.",
    codeSnippet: `function Text({ as: Component = 'p', className, children, ...props }) {
  return (
    <Component className={\`text-base \${className || ''}\`} {...props}>
      {children}
    </Component>
  );
}`,
    practiceTask: "Build a compound `<Tabs>` component with polymorphic `<Button>` triggers.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 28,
    phase: 2,
    title: "Phase 2 Milestone: Real-Time Analytics UI with React 19 Actions",
    summary: "Combine React 19 `useActionState`, `useOptimistic`, `useTransition`, and Glassmorphism design into a real-time Analytics Dashboard.",
    topics: ["React 19 Actions", "Optimistic state", "Non-blocking filtering", "Compound UI components"],
    keyConcept: "Building production-grade interactive dashboards utilizing React 19's full action and concurrent feature suite.",
    codeSnippet: `// Phase 2 Milestone Architecture Blueprint
// src/
// ├── components/AnalyticsHeader.jsx, LiveFeed.jsx, MetricCard.jsx
// └── App.jsx`,
    practiceTask: "Build and complete the Phase 2 Real-Time Analytics Dashboard milestone!",
    estimatedTime: "3 Hours"
  },

  // PHASE 3 (DAYS 29-42)
  {
    day: 29,
    phase: 3,
    title: "Modern Client Routing: TanStack Router & React Router v7",
    summary: "Master 2026 client-side routing concepts: type-safe routes, nested layouts, loader data fetching, and search params.",
    topics: ["Type-safe routing", "Nested routes & `<Outlet />`", "Route Loaders & Actions"],
    keyConcept: "Modern routers treat URLs as the source of truth for UI state, with built-in data loading and type-safety.",
    codeSnippet: `import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [{ path: "dashboard", element: <Dashboard /> }]
  }
]);

export function App() { return <RouterProvider router={router} />; }`,
    practiceTask: "Set up a multi-page app with nested layout navigation and dynamic route parameters.",
    estimatedTime: "2 Hours"
  },
  {
    day: 30,
    phase: 3,
    title: "Route Loaders & URL Search Params State Synchronization",
    summary: "Learn how route loaders fetch data before rendering and store active filters in URL query parameters.",
    topics: ["Route Loader functions", "useSearchParams hook", "Syncing state with URL"],
    keyConcept: "Storing active filters in search params (`?category=tech&page=2`) allows users to bookmark and share exact page views.",
    codeSnippet: `function ProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";

  const setCategory = (newCat) => {
    setSearchParams(prev => { prev.set("category", newCat); return prev; });
  };

  return <FilterButtons active={category} onSelect={setCategory} />;
}`,
    practiceTask: "Build a filterable product catalog where all filter states are synced live to the URL query string.",
    estimatedTime: "2 Hours"
  },
  {
    day: 31,
    phase: 3,
    title: "Server State with TanStack Query v5 (React Query)",
    summary: "Understand why server state (caching, invalidation, background refetching) should be separated from local UI state.",
    topics: ["QueryClient & QueryClientProvider", "useQuery hook", "staleTime vs gcTime"],
    keyConcept: "TanStack Query eliminates manual useEffect data fetching, providing automatic caching, retries, and background synchronization.",
    codeSnippet: `import { useQuery } from '@tanstack/react-query';

function UserList() {
  const { data, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(res => res.json()),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <p>Loading...</p>;
  return <ul>{data.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
    practiceTask: "Set up TanStack Query in an app and fetch a list of items with a 5-minute staleTime cache.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 32,
    phase: 3,
    title: "TanStack Query Mutations & Cache Invalidation",
    summary: "Execute POST/PUT/DELETE operations using `useMutation` and invalidate stale cached query data automatically.",
    topics: ["useMutation hook", "onSuccess callbacks", "queryClient.invalidateQueries"],
    keyConcept: "After mutating data on the server, invalidate the affected query keys so TanStack Query refetches fresh data automatically.",
    codeSnippet: `import { useMutation, useQueryClient } from '@tanstack/react-query';

function AddTodoForm() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (newTodo) => axios.post('/api/todos', newTodo),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] })
  });

  return <button onClick={() => mutation.mutate({ title: 'New' })}>Add</button>;
}`,
    practiceTask: "Implement item creation and deletion using `useMutation` with automatic query invalidation.",
    estimatedTime: "2 Hours"
  },
  {
    day: 33,
    phase: 3,
    title: "Optimistic Updates & Infinite Scroll Queries",
    summary: "Perform optimistic UI updates with TanStack Query and build infinite scrolling feeds with `useInfiniteQuery`.",
    topics: ["onMutate callback & rollback", "useInfiniteQuery hook", "getNextPageParam"],
    keyConcept: "Cancel outgoing refetches, save snapshot of current state, update cache optimistically, and rollback if server fails.",
    codeSnippet: `const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ['feed'],
  queryFn: ({ pageParam = 1 }) => fetch(\`/api/feed?page=\${pageParam}\`).then(r => r.json()),
  getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
});`,
    practiceTask: "Build an infinite-scrolling social media feed with an IntersectionObserver trigger.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 34,
    phase: 3,
    title: "Global Client State with Zustand",
    summary: "Master Zustand: the fast, lightweight, hook-based state management store that replaces complex Redux boilerplate.",
    topics: ["create store function", "Selector optimization", "Persist middleware"],
    keyConcept: "Zustand uses atomic selectors so components re-render ONLY when their specific selected slice of state changes.",
    codeSnippet: `import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      addItem: (product) => set((state) => ({ items: [...state.items, product] })),
      clearCart: () => set({ items: [] })
    }),
    { name: 'shopping-cart' }
  )
);`,
    practiceTask: "Build an e-commerce shopping cart store using Zustand with persistent localStorage middleware.",
    estimatedTime: "2 Hours"
  },
  {
    day: 35,
    phase: 3,
    title: "Atomic State Management with Jotai",
    summary: "Explore the atomic state management approach of Jotai (atoms) vs centralized stores (Zustand/Redux).",
    topics: ["atom primitive", "useAtom hook", "Derived read-only atoms"],
    keyConcept: "Jotai manages state at the atom level, making it ideal for highly dynamic, decoupled UI components.",
    codeSnippet: `import { atom, useAtom } from 'jotai';

const countAtom = atom(0);
const doubleCountAtom = atom((get) => get(countAtom) * 2);

function Counter() {
  const [count, setCount] = useAtom(countAtom);
  const [doubleCount] = useAtom(doubleCountAtom);
  return <button onClick={() => setCount(c => c + 1)}>Count: {count} (x2: {doubleCount})</button>;
}`,
    practiceTask: "Build a canvas/drawing settings app using Jotai atomic state.",
    estimatedTime: "2 Hours"
  },
  {
    day: 36,
    phase: 3,
    title: "Enterprise Form Validation (React Hook Form + Zod)",
    summary: "Combine React Hook Form for performant, uncontrolled form inputs with Zod schema validation for strict type safety.",
    topics: ["useForm hook", "Zod schema definition `z.object()`", "zodResolver integration"],
    keyConcept: "Zod defines runtime schemas that generate static TypeScript types automatically, eliminating manual form validation logic.",
    codeSnippet: `import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Min 8 chars"),
});

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={handleSubmit(data => console.log(data))}>
      <input {...register("email")} />
      {errors.email && <p>{errors.email.message}</p>}
      <button type="submit">Sign In</button>
    </form>
  );
}`,
    practiceTask: "Build a multi-field user registration form with Zod schema validation and error feedback.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 37,
    phase: 3,
    title: "Complex Multi-Step Form Wizard Architecture",
    summary: "Architect a multi-step checkout/onboarding wizard with persistent state across step transitions.",
    topics: ["Step index state", "Preserving partial form input", "Per-step validation with Zod"],
    keyConcept: "Keep step state in a top-level parent component or Zustand store while isolating step inputs.",
    codeSnippet: `function MultiStepWizard() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  return (
    <div>
      {step === 1 && <PersonalStep onNext={d => { setFormData(p => ({...p, ...d})); setStep(2); }} />}
      {step === 2 && <ReviewStep data={formData} />}
    </div>
  );
}`,
    practiceTask: "Build a 3-step checkout wizard with Zod validation per step.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 38,
    phase: 3,
    title: "WebSockets & Real-Time Data in React",
    summary: "Connect React applications to real-time WebSocket streams with reconnect logic and state syncing.",
    topics: ["WebSocket API lifecycle", "Custom `useWebSocket` hook", "Cleaning up connections"],
    keyConcept: "Always close WebSocket connections in the `useEffect` cleanup function to prevent memory leaks.",
    codeSnippet: `function useWebSocket(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const socket = new WebSocket(url);
    socket.onmessage = (event) => setData(JSON.parse(event.data));
    return () => socket.close();
  }, [url]);

  return data;
}`,
    practiceTask: "Build a real-time stock ticker or chat widget using WebSockets.",
    estimatedTime: "2 Hours"
  },
  {
    day: 39,
    phase: 3,
    title: "Authentication Flows & Token Interceptors",
    summary: "Manage JWT authentication tokens, automatic refresh token rotation, and protected API requests.",
    topics: ["Access vs Refresh tokens", "HTTP-Only cookies", "Auth request interceptors"],
    keyConcept: "Never store sensitive JWT tokens in localStorage if vulnerable to XSS! Prefer HTTP-only secure cookies.",
    codeSnippet: `api.interceptors.response.use(
  res => res,
  async error => {
    if (error.response?.status === 401) {
      await refreshToken();
      return api.request(error.config);
    }
    return Promise.reject(error);
  }
);`,
    practiceTask: "Build an auth interceptor that attempts token refresh before rejecting unauthorized requests.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 40,
    phase: 3,
    title: "Internationalization (i18n) & Localization",
    summary: "Support multiple languages and date/number formatting in React using modern i18n libraries.",
    topics: ["Translation JSON files", "Language switcher", "Intl.NumberFormat & Intl.DateTimeFormat"],
    keyConcept: "Use native `Intl` browser APIs alongside translation keys for locale-aware currency and date formatting.",
    codeSnippet: `const formattedPrice = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
}).format(1299.99);`,
    practiceTask: "Implement multi-language toggle (English / Spanish) with localized date/currency formatting.",
    estimatedTime: "2 Hours"
  },
  {
    day: 41,
    phase: 3,
    title: "Performance Profiling & React DevTools",
    summary: "Identify slow component re-renders, flame graph bottlenecks, and unnecessary prop mutations using React Developer Tools.",
    topics: ["React DevTools Profiler tab", "Flamegraph vs Rank Chart", "Highlight updates"],
    keyConcept: "Never guess performance bottlenecks! Use the React Profiler to measure real component mount and commit times.",
    codeSnippet: `function onRenderCallback(id, phase, actualDuration) {
  console.log(\`[\${id}] \${phase} phase took \${actualDuration.toFixed(2)}ms\`);
}`,
    practiceTask: "Profile a sample application and optimize render times using insights from DevTools.",
    estimatedTime: "1.5 Hours"
  },
  {
    day: 42,
    phase: 3,
    title: "Phase 3 Milestone: Multi-step E-Commerce Checkout with TanStack Query & Zustand",
    summary: "Build a complete, production-grade E-Commerce Storefront & Checkout app combining TanStack Query, Zustand, and Zod forms.",
    topics: ["Zustand persistent cart", "TanStack Query product catalog", "Multi-step checkout form"],
    keyConcept: "Combining state management, API queries, routing, and validated forms into a cohesive e-commerce workflow.",
    codeSnippet: `// Phase 3 Milestone Architecture Blueprint
// src/
// ├── store/cartStore.js
// ├── queries/useProducts.js
// └── App.jsx`,
    practiceTask: "Complete and verify your Phase 3 E-Commerce Checkout milestone application!",
    estimatedTime: "3 Hours"
  },

  // PHASE 4 (DAYS 43-56)
  {
    day: 43,
    phase: 4,
    title: "React Server Components (RSC) Mental Model",
    summary: "Understand the core revolution of RSC: components that run ONLY on the server, producing zero JavaScript bundle shipped to the browser!",
    topics: ["Server Components vs Client Components", "'use client' boundary directive", "Zero-bundle-size server libraries"],
    keyConcept: "Server Components run on the server during rendering and ship pure rendered HTML/JSON stream to the client. Client components run on both!",
    codeSnippet: `import db from '@/lib/db';

export default async function UserProfilePage({ params }) {
  const user = await db.user.findUnique({ where: { id: params.id } });
  return <div><h1>{user.name}</h1><p>{user.email}</p></div>;
}`,
    practiceTask: "Diagram the execution boundary between Server Components and Client Components.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 44,
    phase: 4,
    title: "Next.js 15+ App Router Foundations",
    summary: "Learn directory-based routing in Next.js App Router (`app/page.js`, `app/layout.js`, `app/loading.js`, `app/error.js`).",
    topics: ["File-based Routing conventions", "Root & Nested Layouts", "Streaming loading UI (`loading.jsx`)"],
    keyConcept: "Layouts preserve state, remain interactive, and do not re-render across navigation.",
    codeSnippet: `export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-grid">
      <SidebarNav />
      <main className="content-area">{children}</main>
    </div>
  );
}`,
    practiceTask: "Set up a Next.js App Router project with a shared layout and nested routes.",
    estimatedTime: "2 Hours"
  },
  {
    day: 45,
    phase: 4,
    title: "Data Fetching & Caching in Next.js 15+",
    summary: "Master Next.js extended fetch API with automatic deduplication, static caching, revalidation, and `unstable_cache`.",
    topics: ["fetch() cache options", "Time-based revalidation (`revalidate = 3600`)", "Tag-based revalidation (`revalidateTag`)"],
    keyConcept: "Next.js automatically deduplicates identical `fetch` requests in the same render tree.",
    codeSnippet: `async function getNews() {
  const res = await fetch('https://api.example.com/news', {
    next: { revalidate: 60, tags: ['news'] }
  });
  return res.json();
}`,
    practiceTask: "Implement time-based and tag-based cache revalidation in Next.js.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 46,
    phase: 4,
    title: "Next.js Server Actions & Form Mutations",
    summary: "Execute secure backend functions directly from client forms using Next.js Server Actions with `'use server'`.",
    topics: ["'use server' directive", "Form actions with Server Actions", "revalidatePath & revalidateTag"],
    keyConcept: "Server Actions are type-safe async functions hosted on the server that can be invoked directly from Client or Server components.",
    codeSnippet: `'use server';

import { revalidatePath } from 'next/cache';
import db from '@/lib/db';

export async function createPostAction(formData) {
  const title = formData.get('title');
  await db.post.create({ data: { title } });
  revalidatePath('/posts');
}`,
    practiceTask: "Build a Server Action that inserts data into a mock DB and calls `revalidatePath`.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 47,
    phase: 4,
    title: "Database Integration with Drizzle ORM / Prisma",
    summary: "Connect your modern React/Next.js application to a SQL database (PostgreSQL / SQLite) using Drizzle ORM.",
    topics: ["SQL Schema definition in Drizzle", "Database migrations", "Type-safe query builder"],
    keyConcept: "Drizzle ORM provides zero-overhead, lightweight SQL queries with full TypeScript inference.",
    codeSnippet: `import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});`,
    practiceTask: "Define a schema and execute query operations using Drizzle ORM in Server Actions.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 48,
    phase: 4,
    title: "Authentication in Next.js (Auth.js / NextAuth & Middleware)",
    summary: "Implement user authentication, session cookies, OAuth providers, and route protection via Next.js Middleware.",
    topics: ["Auth.js setup", "Session management", "Protected routes via `middleware.ts`"],
    keyConcept: "Middleware executes before a request is completed, allowing instant redirect for unauthenticated users.",
    codeSnippet: `import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('session-token');
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}`,
    practiceTask: "Create Next.js middleware that guards `/dashboard` routes from unauthenticated users.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 49,
    phase: 4,
    title: "Streaming UI with Suspense & Loading Skeletons",
    summary: "Stream slow server component data progressively to the client using React `<Suspense>` boundaries and UI skeletons.",
    topics: ["Progressive HTML streaming", "Loading skeleton design", "<Suspense> boundary placement"],
    keyConcept: "Streaming breaks down the page's HTML into chunks and streams them to the client as soon as data becomes available.",
    codeSnippet: `import { Suspense } from 'react';

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard Overview</h1>
      <Suspense fallback={<MetricsSkeleton />}>
        <SlowMetricsComponent />
      </Suspense>
    </div>
  );
}`,
    practiceTask: "Build a dashboard page with streaming Suspense skeleton loaders for slow data cards.",
    estimatedTime: "2 Hours"
  },
  {
    day: 50,
    phase: 4,
    title: "Parallel & Intercepting Routes in Next.js",
    summary: "Master complex UI patterns like modal overlays over parent pages using Next.js `@slot` parallel routes and `(.)` intercepting routes.",
    topics: ["Parallel routes `@modal` slots", "Intercepting routes `(.)photo`", "URL-addressable modals"],
    keyConcept: "Intercepting routes allow loading a route within the current layout while keeping the background context intact.",
    codeSnippet: `export default function PhotoModal({ params }) {
  return <Modal><PhotoDetail id={params.id} /></Modal>;
}`,
    practiceTask: "Build a URL-addressable photo gallery modal using Next.js intercepting routes.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 51,
    phase: 4,
    title: "Route Handlers & REST API Endpoints",
    summary: "Create custom backend API routes in Next.js using `app/api/route.js` supporting GET, POST, PUT, DELETE.",
    topics: ["NextResponse & NextRequest", "Reading body JSON & headers", "Setting HTTP status codes"],
    keyConcept: "Route Handlers allow building traditional REST API endpoints inside the Next.js App Router.",
    codeSnippet: `import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const newItem = await saveToDb(body);
  return NextResponse.json(newItem, { status: 201 });
}`,
    practiceTask: "Create a REST Route Handler with input validation and custom status codes.",
    estimatedTime: "2 Hours"
  },
  {
    day: 52,
    phase: 4,
    title: "Type-Safe APIs with tRPC / Server Actions",
    summary: "Achieve end-to-end type safety between client and server without code generation using tRPC or Server Actions.",
    topics: ["End-to-end type safety concept", "tRPC procedure definitions", "Zod input schemas in tRPC"],
    keyConcept: "tRPC shares TypeScript types directly between server and client, catching API contract breakages at compile time.",
    codeSnippet: `export const appRouter = router({
  getUser: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => await db.users.find(input.id)),
});`,
    practiceTask: "Setup a type-safe API procedure and consume it from a client component.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 53,
    phase: 4,
    title: "File Uploads & Cloud Storage Integration",
    summary: "Handle file uploads (images, PDFs) safely in React using Server Actions and S3/UploadThing cloud storage.",
    topics: ["FormData file binary parsing", "Pre-signed S3 upload URLs", "Client file preview generation"],
    keyConcept: "Generate pre-signed upload URLs on the server to upload files directly from the browser to cloud storage safely.",
    codeSnippet: `async function handleFileUpload(file) {
  const { uploadUrl, fileKey } = await getPresignedUrl(file.name);
  await fetch(uploadUrl, { method: 'PUT', body: file });
  return fileKey;
}`,
    practiceTask: "Build an image uploader component with live preview and upload progress bar.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 54,
    phase: 4,
    title: "SEO Optimization, OpenGraph & Metadata API",
    summary: "Generate dynamic metadata, OpenGraph images (`@vercel/og`), and sitemaps in Next.js for high search engine visibility.",
    topics: ["generateMetadata function", "Dynamic Open Graph social images", "sitemap.ts & robots.ts generation"],
    keyConcept: "Dynamic metadata functions run on the server, extracting route params to build customized SEO meta tags for every page.",
    codeSnippet: `export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  return {
    title: \`\${product.name} | MyStore\`,
    description: product.description,
    openGraph: { images: [product.imageUrl] },
  };
}`,
    practiceTask: "Implement `generateMetadata` for dynamic blog posts with OpenGraph image tags.",
    estimatedTime: "2 Hours"
  },
  {
    day: 55,
    phase: 4,
    title: "Security & Vulnerability Prevention in React",
    summary: "Protect your React applications against Cross-Site Scripting (XSS), CSRF, SQL Injection, and sensitive data leakage.",
    topics: ["XSS risks (`dangerouslySetInnerHTML`)", "Sanitizing user HTML with DOMPurify", "Content Security Policy (CSP)"],
    keyConcept: "Never expose secret API keys without server scoping! Only prefix variables with `NEXT_PUBLIC_` if intended for public browser consumption.",
    codeSnippet: `import DOMPurify from 'dompurify';

function SafeHTML({ rawUserHtml }) {
  const cleanHtml = DOMPurify.sanitize(rawUserHtml);
  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
}`,
    practiceTask: "Audit an app for XSS vulnerabilities and sanitize untrusted HTML input with DOMPurify.",
    estimatedTime: "2 Hours"
  },
  {
    day: 56,
    phase: 4,
    title: "Phase 4 Milestone: Full-Stack SaaS MVP (Next.js 15, Drizzle, Auth & Server Actions)",
    summary: "Construct a complete Full-Stack SaaS application featuring user authentication, database CRUD via Drizzle ORM, and Server Actions.",
    topics: ["RSC architecture", "Next.js App Router", "Server Actions", "Drizzle ORM", "Auth Middleware"],
    keyConcept: "Synthesizing full-stack React server components, database operations, and secure authentication into a functional SaaS platform.",
    codeSnippet: `// Phase 4 Milestone SaaS Architecture Blueprint
// app/
// ├── (auth)/login, signup
// ├── (dashboard)/dashboard, settings
// └── lib/db/schema.ts`,
    practiceTask: "Deploy and verify your Phase 4 Full-Stack SaaS MVP milestone project!",
    estimatedTime: "3.5 Hours"
  },

  // PHASE 5 (DAYS 57-70)
  {
    day: 57,
    phase: 5,
    title: "Automated Testing Strategy & Vitest Setup",
    summary: "Set up Vitest as a blazingly fast unit & integration test runner for React applications.",
    topics: ["Vitest configuration", "Test suites (`describe`, `it`, `expect`)", "Mocking modules (`vi.fn()`)"],
    keyConcept: "Vitest shares Vite's build pipeline and transformation config, providing instant execution and watch mode.",
    codeSnippet: `import { describe, it, expect } from 'vitest';
import { calculateDiscount } from './pricing';

describe('calculateDiscount', () => {
  it('applies 20% discount correctly', () => {
    expect(calculateDiscount(100, 0.2)).toBe(80);
  });
});`,
    practiceTask: "Configure Vitest and write unit tests for 3 utility calculation functions.",
    estimatedTime: "2 Hours"
  },
  {
    day: 58,
    phase: 5,
    title: "React Testing Library (RTL) Component Testing",
    summary: "Test React components from the end-user perspective using React Testing Library queries and user-event simulation.",
    topics: ["RTL philosophy", "getByRole, findByText, queryByTestId", "@testing-library/user-event"],
    keyConcept: "The more your tests resemble the way your software is used, the more confidence they give you.",
    codeSnippet: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter';

test('increments counter on button click', async () => {
  render(<Counter />);
  const button = screen.getByRole('button', { name: /count/i });
  await userEvent.click(button);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});`,
    practiceTask: "Write React Testing Library component tests for an interactive form and button.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 59,
    phase: 5,
    title: "Mocking Network Requests with MSW (Mock Service Worker)",
    summary: "Interception network calls at the network level using Service Workers with MSW for deterministic testing.",
    topics: ["MSW setup & rest/http handlers", "Intercepting GET & POST requests", "Simulating API error responses"],
    keyConcept: "MSW intercepts requests at the network layer, letting component fetch logic execute without modification during tests.",
    codeSnippet: `import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

export const handlers = [
  http.get('/api/user', () => HttpResponse.json({ name: 'Alex' })),
];

export const server = setupServer(...handlers);`,
    practiceTask: "Setup MSW handlers to test component error states when the API returns 500 Server Error.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 60,
    phase: 5,
    title: "End-to-End Testing with Playwright",
    summary: "Automate real browser user journeys across Chromium, Firefox, and WebKit using Playwright E2E test framework.",
    topics: ["Playwright test runner setup", "Locators & assertions", "Testing multi-page navigation"],
    keyConcept: "E2E tests verify that all client, server, routing, and database layers work together seamlessly in real browsers.",
    codeSnippet: `import { test, expect } from '@playwright/test';

test('user can log in and view dashboard', async ({ page }) => {
  await page.goto('http://localhost:3000/login');
  await page.fill('input[name="email"]', 'user@example.com');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:3000/dashboard');
});`,
    practiceTask: "Write a Playwright test script for a user checkout workflow.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 61,
    phase: 5,
    title: "Web Vitals & Performance Optimization Diagnostics",
    summary: "Measure and optimize Core Web Vitals (LCP, INP, CLS) to deliver instantaneous 60fps React user experiences.",
    topics: ["Core Web Vitals metrics (LCP, INP, CLS)", "Lighthouse auditing", "Code splitting with dynamic imports"],
    keyConcept: "INP (Interaction to Next Paint) measures page responsiveness. Keep main thread tasks short under 50ms.",
    codeSnippet: `import { lazy, Suspense } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <HeavyChart />
    </Suspense>
  );
}`,
    practiceTask: "Audit an app with Lighthouse and implement code-splitting dynamic imports to improve LCP score.",
    estimatedTime: "2 Hours"
  },
  {
    day: 62,
    phase: 5,
    title: "Bundle Analysis & Memory Leak Profiling",
    summary: "Inspect production JavaScript bundles with `@next/bundle-analyzer` or `rollup-plugin-visualizer` to eliminate bloat.",
    topics: ["Bundle analyzer treemap", "Tree-shaking dead code", "Identifying duplicate dependencies"],
    keyConcept: "Ensure third-party libraries support tree-shaking so unused code is stripped during build.",
    codeSnippet: `import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [react(), visualizer({ open: true })]
});`,
    practiceTask: "Generate a bundle visualizer report and optimize imported package sizes.",
    estimatedTime: "2 Hours"
  },
  {
    day: 63,
    phase: 5,
    title: "Monorepos & Micro-frontends (Turborepo / Nx)",
    summary: "Structure large-scale enterprise React codebases into monorepos sharing component design systems and utilities.",
    topics: ["Turborepo architecture", "Shared UI component packages", "Workspace dependency linking"],
    keyConcept: "Monorepos allow sharing code and design systems across multiple web apps with incremental build caching.",
    codeSnippet: `{
  "pipeline": {
    "build": { "dependsOn": ["^build"], "outputs": [".next/**", "dist/**"] }
  }
}`,
    practiceTask: "Set up a simple Turborepo monorepo with a shared UI library and a Vite app.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 64,
    phase: 5,
    title: "Capstone Project Day 1: System Architecture & Design System",
    summary: "Begin building your grand production Capstone Project! Define the data models, layout system, and component library.",
    topics: ["Capstone Requirements definition", "Database ERD diagramming", "Design system token setup"],
    keyConcept: "Thorough planning and component boundary definition prevent architectural refactoring later in development.",
    codeSnippet: `// Capstone Blueprint: Full-stack Modern Real-Time Collaboration & SaaS Tool`,
    practiceTask: "Initialize the Capstone repository, configure styling system, and set up database schema.",
    estimatedTime: "3 Hours"
  },
  {
    day: 65,
    phase: 5,
    title: "Capstone Project Day 2: Authentication & Core Database Models",
    summary: "Implement authentication middleware, session handling, database migrations, and user access control.",
    topics: ["Auth integration", "DB Seed data scripts", "User management actions"],
    keyConcept: "Establishing solid authentication and data models enables rapid feature development.",
    codeSnippet: `export async function createWorkspaceAction(formData) {
  // Validate input -> Database insert -> Revalidate cache
}`,
    practiceTask: "Complete authentication flow and user workspace creation endpoints.",
    estimatedTime: "3 Hours"
  },
  {
    day: 66,
    phase: 5,
    title: "Capstone Project Day 3: Main Application Features & Real-Time Sync",
    summary: "Develop the primary application interactive dashboards, data tables, and live state updates.",
    topics: ["Complex UI workflows", "Optimistic state management", "React 19 Actions integration"],
    keyConcept: "Applying React 19 Actions, optimistic updates, and clean component architecture.",
    codeSnippet: `// Interactive Capstone Feature Module`,
    practiceTask: "Build the core interactive feature module of your Capstone application.",
    estimatedTime: "3.5 Hours"
  },
  {
    day: 67,
    phase: 5,
    title: "Capstone Project Day 4: Automated Testing Suite & QA",
    summary: "Write comprehensive unit, component, and E2E test suites covering key user paths in your Capstone project.",
    topics: ["Vitest unit test execution", "React Testing Library suite", "Playwright E2E verification"],
    keyConcept: "High automated test coverage guarantees code stability for future refactoring and deployments.",
    codeSnippet: `// E2E test script covering Capstone user flow from signup to checkout`,
    practiceTask: "Achieve clean test execution across unit and E2E test suites for your Capstone app.",
    estimatedTime: "3 Hours"
  },
  {
    day: 68,
    phase: 5,
    title: "Capstone Project Day 5: Performance Optimization & Auditing",
    summary: "Conduct Lighthouse audits, optimize image loading, inspect bundle sizes, and eliminate unnecessary re-renders.",
    topics: ["Lighthouse score audit", "Dynamic imports", "Image optimization"],
    keyConcept: "Fine-tuning performance metrics to achieve 95+ scores across Performance, Accessibility, and Best Practices.",
    codeSnippet: `// Dynamic import & suspense wrapping for heavy bundle components`,
    practiceTask: "Optimize Capstone bundle size and verify Lighthouse performance scores.",
    estimatedTime: "3 Hours"
  },
  {
    day: 69,
    phase: 5,
    title: "CI/CD Pipeline, Vercel Deployment & Error Monitoring",
    summary: "Configure automated GitHub Actions CI/CD workflows, deploy to production on Vercel, and integrate Sentry error tracking.",
    topics: ["GitHub Actions workflow config", "Vercel deployment setup", "Sentry exception tracking"],
    keyConcept: "Automating testing and build checks on every git push ensures zero broken builds in production.",
    codeSnippet: `# .github/workflows/deploy.yml
name: CI/CD Pipeline
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run test && npm run build`,
    practiceTask: "Deploy your Capstone app to Vercel and verify GitHub Actions CI test passes.",
    estimatedTime: "2.5 Hours"
  },
  {
    day: 70,
    phase: 5,
    title: "Day 70 Graduation: Portfolio Showcase & Career Roadmap!",
    summary: "Congratulations! Showcase your Capstone project in your portfolio, review your 70-day journey, and chart your career path.",
    topics: ["Portfolio project presentation", "GitHub repository README polish", "Resume & LinkedIn showcase"],
    keyConcept: "You are now a proficient React 2026 Engineer capable of building high-performance modern full-stack web applications!",
    codeSnippet: `// 🎓 Congratulations on completing your 70-Day React 2026 Learning Journey!
console.log("Status: React 2026 Mastered 🚀");`,
    practiceTask: "Publish your Capstone project link, polish your portfolio README, and celebrate your achievement!",
    estimatedTime: "2 Hours"
  }
];
