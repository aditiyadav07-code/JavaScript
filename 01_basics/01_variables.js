const accountId = 1107
let accountEmail = "aditi@gmail.com"
var accountPassword = "1280" // {} -> scopes
accountCity = "Mumbai"
let accountState;

// accountId = 1708 not allowed

accountEmail = "itida@gmail.com"
accountPassword = "1234"
accountCity = "Kolkata"

console.log(accountId);

/*
Prefer not to use var 
because of issue in block scope and functional scope
*/
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

/*
VARIABLES -
1. const: Must be initialized when declared. Cannot be reassigned.
2. let: Can be declared without assigning a value initially.
3. Uninitialized variables declared with let have the value `undefined`.
4. JavaScript statements are generally terminated using a semicolon (;).
5. `console.table()` displays multiple values in a tabular format.
*/