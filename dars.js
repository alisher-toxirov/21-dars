//Find Avarage
function findAverage(array) {
    if (array.length === 0) {
        return 0;
    }
    const arrayNumber = array.reduce((a, b) => {
        return a + b
    }, 0)
    return arrayNumber / array.length
}

console.log(findAverage([1, 2, 3, 4, 5, , 6, 7]));



//Find ppositive or negative

function countPositivesSumNegatives(input) {
    // if (input.length === 0) {
    //     return 0;
    // }
    let countOfPositives = 0;
    let sumOfNegatives = 0;


    for (key of input) {
        if (key > 0) {
            countOfPositives++;
        } else {
            sumOfNegatives += key;
        }
    }
    return [countOfPositives, sumOfNegatives];
}

console.log(countPositivesSumNegatives([1, 2, 3, 4, 5, 6, -2, -5, -16]));