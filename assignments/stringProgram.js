let originalWord="madam"
let reversedWord=""
let w=originalWord.split('')

for (let s = w.length-1; s>=0; s--) {
    reversedWord+=w[s]
}
console.log(reversedWord)
if (originalWord==reversedWord) {
    console.log(`It’s a palindrome!`)
    
}
else{
    console.log(`Not a palindrome!`)
}