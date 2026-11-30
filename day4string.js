
function reverseString(str) {

    let result = "";
    let i;

    for (i = str.length - 1; i >= 0; i--) {

        result = result + str[i];

    }

    return result;
}

console.log(reverseString("testleaf"));

console.log(reverseString("Automation"));
