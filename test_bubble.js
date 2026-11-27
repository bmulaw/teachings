
const test_bubble = (array) => {

    // array = [ 4, 8 , 1, 99, 3 ]
    // i=0. [ 4, 1 , 8, 3, 99 ]
        //              j
    // i=1. [ 1, 4 , 3, 8, 99 ]
        //              j
    // i=2. [ 1, 3 , 4, 8, 99 ]
        //                  j
    // i=3. [ 1, 3 , 4, 8, 99 ]
        //                  j

    for (let i =0; i < array.length; i++) {
        for (let j=0; j < array.length-1; j++) {
            if (array[j] > array[j+1]) {
                let temp = array[j]
                array[j] = array[j+1]
                array[j+1] = temp
            }
        }
    }

}