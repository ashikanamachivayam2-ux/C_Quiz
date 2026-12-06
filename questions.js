// 25 levels × 3 questions. Format: [question, [options], indexOfCorrectOption]
// Backticks `like this` are rendered as inline code. Options are shuffled at runtime.

const L = (name, emoji, rIcon, rName, ...qs) => ({
  name, emoji, reward: { icon: rIcon, name: rName },
  qs: qs.map(([q, o, a]) => ({ q, o, a })),
});

const LEVELS = [
  L("Hello, C!", "👋", "🌸", "Cherry Blossom",
    ["Which function is the entry point of every C program?", ["`main()`", "`start()`", "`begin()`", "`run()`"], 0],
    ["Which header file do you include to use `printf`?", ["`<stdlib.h>`", "`<stdio.h>`", "`<string.h>`", "`<math.h>`"], 1],
    ["How does a normal C statement end?", ["With a period", "With a colon", "With a semicolon", "With a comma"], 2]),

  L("Data Types", "🔢", "🎀", "Silk Ribbon",
    ["On most modern systems, how big is an `int`?", ["1 byte", "2 bytes", "4 bytes", "8 bytes"], 2],
    ["Which type is best for numbers with decimals?", ["`int`", "`char`", "`float`", "`void`"], 2],
    ["What does a `char` variable store?", ["A single character", "A whole sentence", "A decimal number", "A true/false value"], 0]),

  L("Variables", "📦", "🧣", "Cosy Scarf",
    ["Which is a valid variable name in C?", ["`2num`", "`my-var`", "`_count`", "`int`"], 2],
    ["Which keyword makes a variable unchangeable?", ["`static`", "`const`", "`extern`", "`auto`"], 1],
    ["What is `int x = 5;`?", ["Only a declaration", "A declaration with initialization", "A function call", "A macro"], 1]),

  L("Operators", "➕", "🕶️", "Cool Shades",
    ["What is `7 % 3`?", ["2", "1", "0", "3"], 1],
    ["What is `10 / 4` when both are `int`?", ["2.5", "2", "3", "2.0"], 1],
    ["What does `x++` do?", ["Uses x, then adds 1", "Adds 1, then uses x", "Subtracts 1", "Doubles x"], 0]),

  L("Input & Output", "⌨️", "🎩", "Magic Top Hat",
    ["Which format specifier prints an `int`?", ["`%d`", "`%f`", "`%c`", "`%s`"], 0],
    ["To read an `int` with `scanf`, you pass the variable with which symbol?", ["`*`", "`&`", "`#`", "`@`"], 1],
    ["What does `printf(\"%.2f\", 3.14159)` print?", ["3.14159", "3.1", "3.14", "3"], 2]),

  L("If / Else", "🔀", "🍡", "Sweet Dango",
    ["Which operator checks equality?", ["`=`", "`==`", "`===`", "`:=`"], 1],
    ["What happens with `if (0) { ... }`?", ["Block always runs", "Block never runs", "Compile error", "Runs once"], 1],
    ["What does `&&` mean?", ["Logical OR", "Logical AND", "Bitwise AND", "Logical NOT"], 1]),

  L("Switch", "🎛️", "⭐", "Wishing Star",
    ["Which keyword stops a `switch` case from falling through?", ["`exit`", "`stop`", "`break`", "`end`"], 2],
    ["When does the `default` case run?", ["When a case matches", "When no case matches", "Always first", "Never"], 1],
    ["Which types can a `switch` expression use?", ["`float` only", "Integer/char types", "Strings", "Arrays"], 1]),

  L("While Loops", "🔁", "🌙", "Moon Charm",
    ["A `do-while` loop body runs at least...", ["0 times", "1 time", "2 times", "Forever"], 1],
    ["What is `while (1)`?", ["A syntax error", "An infinite loop", "Runs once", "Never runs"], 1],
    ["After `int i = 0; while (i < 3) i++;` what is `i`?", ["2", "3", "4", "0"], 1]),

  L("For Loops", "🎡", "🍃", "Leaf Crown",
    ["The three parts of a `for` header are...", ["init; condition; update", "condition; init; update", "start; stop; skip", "init; update; condition"], 0],
    ["How many times does `for (i = 0; i < 5; i++)` run?", ["4", "5", "6", "0"], 1],
    ["What is `for (;;)`?", ["An error", "An infinite loop", "Zero iterations", "One iteration"], 1]),

  L("Break & Continue", "⏭️", "🦋", "Blue Butterfly",
    ["What does `continue` do?", ["Exits the loop", "Skips to the next iteration", "Ends the program", "Returns from main"], 1],
    ["Inside nested loops, `break` in the inner loop exits...", ["All loops", "Only the innermost loop", "The function", "The program"], 1],
    ["Output of `for(i=1;i<=5;i++){ if(i==3) continue; printf(\"%d\", i); }`?", ["12345", "1245", "12", "345"], 1]),

  L("Functions", "🧩", "🧁", "Frosted Cupcake",
    ["Which return type means 'returns nothing'?", ["`null`", "`void`", "`empty`", "`none`"], 1],
    ["By default, C passes arguments by...", ["Reference", "Value", "Name", "Pointer"], 1],
    ["What is a function prototype?", ["The function body", "A declaration of name, return type and parameters", "A loop", "A macro"], 1]),

  L("Recursion & Scope", "🌀", "🎧", "Lo-fi Headphones",
    ["Every recursive function needs a...", ["Loop", "Base case", "Global variable", "Pointer"], 1],
    ["A variable declared inside a function is...", ["Global", "Local to that function", "Shared by all functions", "Constant"], 1],
    ["`fact(n) = n * fact(n-1)`, `fact(1) = 1`. What is `fact(3)`?", ["3", "6", "9", "1"], 1]),

  L("Arrays", "📚", "🌈", "Tiny Rainbow",
    ["What is the index of the first array element?", ["1", "0", "-1", "Depends"], 1],
    ["For `int a[5];` the last valid index is...", ["5", "4", "6", "3"], 1],
    ["How many elements in `int a[] = {1, 2, 3};`?", ["2", "3", "4", "Unknown"], 1]),

  L("Strings", "🧵", "🔮", "Crystal Ball",
    ["A C string ends with which character?", ["`'\\n'`", "`'\\0'`", "`' '`", "`EOF`"], 1],
    ["Which function gives the length of a string?", ["`size()`", "`len()`", "`strlen()`", "`length()`"], 2],
    ["How many bytes does `\"Hi\"` occupy in memory?", ["2", "3", "4", "1"], 1]),

  L("2D Arrays", "🧮", "🎐", "Wind Chime",
    ["How many elements are in `int m[2][3];`?", ["5", "6", "8", "2"], 1],
    ["`m[1][2]` refers to...", ["Row 1, column 2 (zero-indexed)", "Row 2, column 1", "Row 1, column 1", "Invalid syntax"], 0],
    ["What is the usual way to walk through a 2D array?", ["Nested loops", "A `switch`", "A macro", "`goto` only"], 0]),

  L("Pointer Basics", "📍", "🪄", "Starlight Wand",
    ["A pointer stores...", ["A character", "A memory address", "A float", "A file"], 1],
    ["The `&` operator gives...", ["The value", "The address of a variable", "The size", "The remainder"], 1],
    ["In an expression, `*p` means...", ["Multiply", "Dereference: the value p points to", "Divide", "Declare p"], 1]),

  L("Pointers & Arrays", "🔗", "🍓", "Juicy Strawberry",
    ["In most expressions an array name acts like...", ["A pointer to its first element", "A pointer to its last element", "A string", "NULL"], 0],
    ["If `p` points to `a[0]`, then `p + 1` points to...", ["`a[1]`", "`a[0]` plus one byte", "`a[2]`", "Nothing valid"], 0],
    ["`*(a + 2)` is the same as...", ["`a + 2`", "`&a[2]`", "`a[2]`", "`a[1]`"], 2]),

  L("Pointers & Functions", "🎯", "🎨", "Pastel Palette",
    ["To let a function modify a caller's variable, pass...", ["Its value", "Its address", "Its type", "Its name as text"], 1],
    ["Given `void swap(int *a, int *b)`, the right call is...", ["`swap(x, y)`", "`swap(&x, &y)`", "`swap(*x, *y)`", "`swap(x&, y&)`"], 1],
    ["Which declares a pointer to a function taking `int` and returning `int`?", ["`int *f(int);`", "`int (*f)(int);`", "`int f*(int);`", "`*int f(int);`"], 1]),

  L("Structures", "🏠", "🛡️", "Moonstone Shield",
    ["Which keyword defines a structure?", ["`class`", "`struct`", "`record`", "`object`"], 1],
    ["With `struct P p;` you access member `x` with...", ["`p->x`", "`p.x`", "`p::x`", "`p#x`"], 1],
    ["With `struct P *p;` you access member `x` with...", ["`p.x`", "`p->x`", "`p::x`", "`&p.x`"], 1]),

  L("Unions & Enums", "🎲", "👑", "Tiny Crown",
    ["Members of a `union` share...", ["The same memory", "Separate memory each", "A file", "Nothing"], 0],
    ["By default, the first `enum` constant has value...", ["0", "1", "-1", "100"], 0],
    ["What does `typedef` do?", ["Creates an alias for a type", "Allocates memory", "Declares a loop", "Imports a header"], 0]),

  L("Dynamic Memory", "🧠", "🚀", "Mini Rocket",
    ["Which header declares `malloc`?", ["`<stdio.h>`", "`<stdlib.h>`", "`<memory.h>`", "`<alloc.h>`"], 1],
    ["What does `malloc` return when it fails?", ["0 as an `int`", "`NULL`", "-1", "Garbage"], 1],
    ["How do you release memory from `malloc`?", ["`delete`", "`free()`", "`release()`", "`remove()`"], 1]),

  L("File Handling", "📂", "🧪", "Bubbly Potion",
    ["Which function opens a file?", ["`open()`", "`fopen()`", "`fileopen()`", "`fread()`"], 1],
    ["What does mode `\"w\"` do?", ["Reads the file", "Creates/truncates the file for writing", "Appends to the end", "Opens as binary only"], 1],
    ["Which function closes a file?", ["`fclose()`", "`close()`", "`end()`", "`fstop()`"], 0]),

  L("Preprocessor", "⚙️", "💎", "Pink Gem",
    ["`#include` is handled by the...", ["Linker", "Preprocessor", "Debugger", "Runtime"], 1],
    ["`#define PI 3.14` creates...", ["A variable", "A macro (text replacement)", "A function", "A new type"], 1],
    ["A typical header guard uses...", ["`#ifndef` / `#define` / `#endif`", "`#loop` / `#end`", "`#guard`", "`#once` only"], 0]),

  L("Bitwise Magic", "✨", "🏆", "Little Trophy",
    ["What is `5 & 3`?", ["1", "7", "6", "2"], 0],
    ["What is `1 << 3`?", ["3", "6", "8", "4"], 2],
    ["Which operator is bitwise XOR?", ["`^`", "`|`", "`&`", "`~`"], 0]),

  L("Boss Level: Golden Fox", "🦊", "🌟", "Golden Fox Charm",
    ["What does `int a[3]={1,2,3}; printf(\"%d\", *(a+1));` print?", ["1", "2", "3", "An address"], 1],
    ["`sizeof(char)` is always...", ["1", "2", "4", "8"], 0],
    ["`strcmp(\"a\", \"a\")` returns...", ["1", "0", "-1", "true"], 1]),
];
