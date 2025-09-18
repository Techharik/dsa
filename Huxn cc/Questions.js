/*

Why the constant are not taken into consideration ine time complexity ? 

*/

const isValidParanthesis = (str) => {
    const stack = []
    const matches = {
        "{": "}",
        "[": "]",
        "(": ")"
    }

    for (let char of str) {
        if (matches[char]) {
            stack.push(char)
        } else {
            const top = stack.pop()
            if (!top || matches[top] !== char) {
                return false;
            }
        }
    }
    return stack.length === 0
}

console.log(isValidParanthesis("()"))
console.log(isValidParanthesis("(){)"))

function reverseString(str) {
    const stack = [];

    for (let char of str) {
        stack.push(char)
    }

    let reverseStr = ''
    while (stack.length > 0) {
        reverseStr += stack.pop()
    }
    return reverseStr
}

console.log(reverseString('Hello world'))