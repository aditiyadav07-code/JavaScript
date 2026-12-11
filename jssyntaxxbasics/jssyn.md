# JavaScript Syntax Rules

Syntax is the set of rules for how programs must be constructed.

```javascript
// How to Declare variables:
let x = 5;
let y = 6;

// How to Compute values:
let z = x + y;

// I am a Comment. I do Nothing
```

## JavaScript Identifiers

An **identifier** is the name you give to a variable.

### Rules for Identifiers

- Must start with a letter, `_`, or `$`.
- Can contain digits after the first character.
- Cannot be a reserved keyword (`let`, `const`, `if`, etc.).
- Are case-sensitive.

## JavaScript and Camel Case

Historically, programmers have used different ways of joining multiple words into one variable name:

### 1. Hyphens

```javascript
first-name, last-name, master-card, inter-city
```

- Hyphens are not allowed in JavaScript. They are reserved for subtractions.

### 2. Underscore

```javascript
first_name, last_name, master_card, inter_city
```

### 3. Upper Camel Case (Pascal Case)

```javascript
FirstName, LastName, MasterCard, InterCity
```

### 4. Lower Camel Case

```javascript
firstName, lastName, masterCard, interCity
```

**JavaScript programmers tend to use lower camel case.**