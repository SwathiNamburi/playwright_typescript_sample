
/*
Enums (enumerations) are a way to define a set of named constants. They are useful
 for representing a group of related values that can be numeric or string-based.
*/
// 1. Numeric Enums (Default)
enum Direction {
  Up,
  Down,
  Left,
  Right
}

let move = Direction.Left;
console.log(move); // Output: 2
// Values are auto-assigned starting from 0.


// 2. Numeric Enum with Custom Values

enum StatusCode {
  OK = 200,
  NotFound = 404,
  Unauthorized = 401
}

console.log(StatusCode.OK);        // 200
console.log(StatusCode[404]);     // 'NotFound'


// 3. String Enums
enum Size {
  Small = 'S',
  Medium = 'M',
  Large = 'L'
}

let tshirt: Size = Size.Medium;
console.log(tshirt); // 'M'


// 4. Heterogeneous Enums (Mixed Types - Not Recommended)
enum Mixed {
  No = 0,
  Yes = 'YES'
}

// - Possible but discouraged due to complexity and confusion.

/*
Use Cases
----------
- Representing options like directions, roles, status codes, etc.
- Avoiding hardcoded values and typos
*/

// Example: Role Enum
enum Role {
  Admin,
  User,
  Guest
}

function checkRole(role: Role) {
  if (role === Role.Admin) {
    console.log('Access granted to Admin panel.');
  }
}

/*
Benefits of Enums
------------------
- Improves code readability
- Enables auto-completion in editors
- Prevents hardcoding of values
- Numeric enums allow reverse lookup
*/