import { bubble_sort } from "./bubble.js";
import { selection_sort } from "./consts/selection.js";
import { insertion_sort } from "./insertion.js";
import { ARRAY50, ARRAY100, ARRAY500 } from "./consts/arrays.js"



console.log("\n")
console.log("BUBBLE SORT")
console.log("---------------------------------------")
// BUBBLE SORT
bubble_sort(ARRAY50)
bubble_sort(ARRAY100)
bubble_sort(ARRAY500)
console.log("---------------------------------------")


console.log("\n")
console.log("SELECTION SORT")
console.log("------------------------------------------")
// SELECTION SORT
selection_sort(ARRAY50)
selection_sort(ARRAY100)
selection_sort(ARRAY500)
console.log("------------------------------------------")


console.log("\n")
console.log("INSERTION SORT")
console.log("------------------------------------------")
// INSERTION SORT
insertion_sort(ARRAY50)
insertion_sort(ARRAY100)
insertion_sort(ARRAY500)
console.log("------------------------------------------")

