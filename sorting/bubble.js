
/*    The goal of Bubble Sort:
    ----------------------------
    1. Go through each element
    2. Compare it to the element to the right of it
    3. If it is bigger, swap those two spots 
    - (i.e. slowly move the biggest number to the back)
*/

export const bubble_sort = (a) =>  {
    let comparisonCount = 0
    let array = Array.from(a)
    let start = performance.now()

    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < (array.length - i - 1); j++) {
            // aha, I should move this number up since it's bigger
            comparisonCount += 1
            if (array[j] > array[j + 1]) {
                let temp = array[j]
                array[j] = array[j + 1]
                array[j + 1] = temp
            }
        }
    }

    let end = performance.now()
    console.log(`Bubble Sort on ${array.length} items took = ${(end-start).toFixed(3)}ms, with ${comparisonCount.toLocaleString('en-US')} comparisons`)
}
