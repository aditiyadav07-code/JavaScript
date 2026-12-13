/*
========================================
    JAVASCRIPT EXECUTION CONTEXT
========================================

// Execution Context:
// The environment in which JavaScript code is executed.

// TYPES OF EXECUTION CONTEXT:

// 1. Global Execution Context (GEC)
//    - Created when JavaScript code starts executing.
//    - It is the default execution context.
//    - In browsers, top-level 'this' refers to the window object.

// 2. Function Execution Context (FEC)
//    - Created whenever a function is called.
//    - Every function call gets its own execution context.
//    - It has its own variable environment.

// 3. Eval Execution Context
//    - Created when code executes inside eval().
//    - Not commonly used in normal JavaScript development.


// TWO PHASES OF JAVASCRIPT EXECUTION:

// 1. Memory Creation Phase (Memory Phase)
//    - Memory is allocated for variables and functions.
//    - Variables declared with 'var' get undefined initially.
//    - Variables declared with 'let' and 'const' remain uninitialized.
//    - Function declarations are stored with their definitions.
//    - Code is NOT executed in this phase.

// 2. Execution Phase
//    - Code executes line by line.
//    - Variables receive their assigned values.
//    - Mathematical operations are performed.
//    - Functions execute when they are called.


// FUNCTION EXECUTION CONTEXT:

// - Whenever a function is called, a new Function Execution Context is created.
// - It goes through the same two phases:
//      1. Memory Creation Phase
//      2. Execution Phase
// - After the function finishes executing, its execution context is removed.
// - The returned value goes back to the calling context.


// CALL STACK:

// - Call Stack manages the execution of function calls.
// - It keeps track of which function is currently executing.
// - It follows LIFO (Last In, First Out).

// LIFO:
// The function that enters the stack last is removed first.

// Example:
// one() calls two()
// two() calls three()

// Execution order:
// 1. one() enters the Call Stack.
// 2. two() enters the Call Stack.
// 3. three() enters the Call Stack.
// 4. three() finishes and is removed.
// 5. two() finishes and is removed.
// 6. one() finishes and is removed.

// - The Global Execution Context remains at the bottom
//   of the Call Stack while the program executes.


// QUICK REVISION:

// Execution Context -> Environment where JS code executes.
// GEC -> Global Execution Context.
// FEC -> Function Execution Context.
// Memory Phase -> Memory allocation.
// Execution Phase -> Code execution.
// Call Stack -> Manages function calls.
// LIFO -> Last In, First Out.
========================================
*/