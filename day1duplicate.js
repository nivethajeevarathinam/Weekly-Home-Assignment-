let num = [56, 78, 90, 23, 90, 76, 43, 56]

for (let i = 0; i < 8; i++) {
    for (let j = i + 1; j < 8; j++) {
        if (num[i] === num[j]) {
            console.log(num[i])
        }
    }
}