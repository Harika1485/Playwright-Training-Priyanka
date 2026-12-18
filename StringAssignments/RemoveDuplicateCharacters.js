let character = "Programming";
let duplicateCharacter = "";

for (let i = 0; i < character.length; i++) {
    if (duplicateCharacter.includes(character[i]) === false) {
        duplicateCharacter = duplicateCharacter + character[i];
    }
}

console.log(duplicateCharacter);