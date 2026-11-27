
/*   The goal of Insertion Sort:
    ----------------------------
    1. Move backwards so that you:
    2. Compare the curr value to the numbers behind it
    3. For each index, if the numbers behind it are bigger, move each numbers up
    4. If the number behind it is smaller, place it in fron of that number
    - (i.e. whichc number is )
*/

function numberWithCommas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export const insertion_sort = (a) =>  {
    let comparisonCount = 0
    let array = Array.from(a)
    let start = performance.now()

    for (let i = 1; i < array.length; i++) {
        
        let curr = array[i]
        let j = i - 1

        comparisonCount += 1
        while (j >= 0 && array[j] > curr) {
            comparisonCount += 1
            // shift element up to make some room
            array[j + 1] = array[j]
            j -= 1
        }

        // ok found the spot to place the value since
        // the numbers behind me are already sorted
        array[j+1] = curr

    }

    let end = performance.now()
    console.log(`Insertion Sort on ${array.length} items took = ${(end-start).toFixed(2)}ms, with ${comparisonCount.toLocaleString('en-US')} comparisons`)
    console.log(a[3], array[3])
    return array
}
