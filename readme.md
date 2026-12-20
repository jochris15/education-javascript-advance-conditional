# ADVANCE CONDITIONAL

Jadi sebenarnya dalam JavaScript, ada beberapa cara untuk menulis conditional statement. Berikut adalah beberapa cara untuk menulis conditional statement di JavaScript: 
- If Else statement
- Switch statement
- Ternary operator

## IF Else Statement
IF Else statement adalah salah satu cara paling umum untuk menulis conditional statement di JavaScript. 

**Digunakan ketika kondisi yang dicheck itu satu atau lebih dari satu**

```js
if (condition1 & condition2) {
  // code to be executed if condition is true
} else if(condition3) {
    // code to be executed if condition1 & condition2 is false and condition3 is true
} else {
    // code to be executed if all conditions are false
}
```

## Switch Statement
Switch statement adalah cara lain untuk menulis conditional statement di JavaScript.

**Digunakan ketika kondisi yang dicheck hanya satu tapi memiliki kemungkinan value yang berbeda-beda**

```js
switch (condition) {
  case value1:
    // code to be executed if condition === value1
    break;
  case value2:
    // code to be executed if condition === value2
    break;
  default:
    // code to be executed if condition doesn't match any case
}
```

## Ternary Operator
Ternary operator adalah cara singkat untuk menulis conditional statement di JavaScript.

**Digunakan ketika butuh 1 line code untuk kondisi yang sederhana**

```js
condition ? expressionIfTrue : expressionIfFalse;
```

## Nested Conditional
Nested conditional adalah conditional statement yang berada di dalam conditional statement lainnya. Biasanya digunakan ketika kita ingin mengecek beberapa kondisi yang kompleks

```js
if (condition1) {
  if (condition2) {
    // code to be executed if condition1 and condition2 are true
  } else {
    // code to be executed if condition1 is true and condition2 is false
  }
} else {
  // code to be executed if condition1 is false
}
```

## IF IF vs IF ELSE
Perbedaan antara IF IF dan IF ELSE adalah pada cara mereka mengecek kondisi.
- IF IF = akan mengecek semua kondisi yang ada.
- IF Else = akan mengecek kondisi pertama yang true dan mengabaikan kondisi lainnya.

```js
// IF IF
if(condition1) {
  // code to be executed if condition1 is true
}

if(condition2) {
  // code to be executed if condition2 is true
}

// IF ELSE
if(condition1) {
  // code to be executed if condition1 is true
} else if(condition2) {
  // code to be executed if condition1 is false and condition2 is true
} else {
  // code to be executed if both condition1 and condition2 are false
}
```

Summary : 
- Gunakan `IF IF` ketika mengecheck 2 kondisi yang tidak berhubungan
- Gunakan `IF ELSE` ketika mengecheck kondisi yang berhubungan
