
const test_insertion = (array) => {

    for (let i = 1; i < array.length; i++) {
        
        let curr = array[i]
        let j = i - 1


        while (j >= 0 && array[j] > curr) {
            // shift element up to make some room
            array[j + 1] = array[j]
            j -= 1
        }

        array[j+1] = curr

    }

}