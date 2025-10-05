// Function calling it self; recursion


function countDown(number) {
    //base cases
    if (number === 0) {
        return;
    }

    console.log(number)
    countDown(number - 1)
};

countDown(7);


// factorial 5! = 5*4*3*2*1

function factorial(number) {
    if (number === 0) {
        return 1
    }
    return number * factorial(number - 1)
}
console.log(factorial(10))
// f(0) = 1
// f(1)  = 1*1 = 1
// f(2)  = 1 *2 = 2
// f(3)  = 3 * 2 = 6
// f(4)  = 4 * 6 = 24
// f(5)  = 5 * 24 = 120