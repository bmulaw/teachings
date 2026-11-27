

const test_selection = (array) => {

    // array = [ 4, 8 , 1, 99, 3 ]
    // ---------------------------------
    // i=0.  [ 4, 8 , 1, 99, 3 ] 
    //         i             j
    // min =   0 --> 2, swap(0,2)
    //       [ 1, 8 , 4, 99, 3 ]
    // ---------------------------------

    // ---------------------------------
    // i=1.  [ 1, 8 , 4, 99, 3 ] 
    //            i          j
    // min =   1 --> 2 --> 4, swap(1,4)
    //       [ 1, 3 , 4, 99, 8 ]
    // ---------------------------------

    // ---------------------------------
    // i=2.  [ 1, 3 , 4, 99, 8 ]
    //                i      j
    // min =   2 stays 2
    //       [ 1, 3 , 4, 99, 8 ]
    // ---------------------------------

    // ---------------------------------
    // i=3.  [  1, 3 , 4, 99, 8]
    //                    i      j
    // min =   3 --> 4, swap(3,4)
    //       [ 1, 3 , 4, 8, 99 ]
    // ---------------------------------


    for (let i=0; i < array.length-1; i++) {
        let minIndex = i
        for (let j=i+1; j < array.length; j++) {
            // hey is there a smaller number in front of me?
            // if so, lets update the minIndex so far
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
        }
    }
}