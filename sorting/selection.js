
/*   The goal of Insertion Sort:
    ----------------------------
    1. Go through each index
    2. Find the smallest number in the unsorted list that belong in that position
    3. Once you find the smallest i number, move that number to index i
    - (i.e. which number is first, second, third... etc)
*/

export const selection_sort = (a) =>  {
    let comparisonCount = 0
    let array = Array.from(a)
    let start = performance.now()

    for (let i=0; i < array.length-1; i++) {
        let minIndex = i

        for (let j=i+1; j < array.length; j++) {
            // hey is there a smaller number in front of me?
            // if so, lets update the minIndex so far
            comparisonCount += 1
            if (array[j] < array[minIndex]) {
                minIndex = j
            }
        }

        // is there a small number that should be placed in this spot?
        // if so, lets place that number in this spot/index.
        if (minIndex != i) {
            let temp = array[i]
            array[i] = array[minIndex]
            array[minIndex] = temp
            // simplier to write as: swap(array, min, j) 
        }
    }

    let end = performance.now()
    console.log(`Selection Sort on ${array.length} items took = ${(end-start).toFixed(3)}ms, with ${comparisonCount.toLocaleString('en-US')} comparisons`)
}
