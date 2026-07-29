//src/exercises/lesson-03/BugEffectLoop.jsx

/* 
  BUG #1 — Effect Issue 

  This component uses useState and useEffect to update a value.
  The effect is running on every render, which causes the
  component to behave incorrectly.
  */

import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// An effect runs after a page is rendered, however in our original code the effect itself
// would call setCount and lead to rerendering of the UI. Which would then run the effect again
// and so forth in a loop. By adding the dependency array as the second part of our useEffect function
// call, we stop this loop from repeating. After rendering once and triggering useEffect, setCount triggers
// a state change that re-renders the page again. This time, useEffect does not run a second time because
// the dependecy array has no dependancies.
