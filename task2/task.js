export function countDifferentLetters(sentence) {
    // Mindent átkonvertálok lowerCase-be a feladat szerint!!!!!
    const lowerSentence = sentence.toLowerCase();

    let found = []

    for (let i = 0; i < lowerSentence.length; i++) {
        const char = lowerSentence[i];
        if (char >= 'a' && char <= 'z') {
            if(!found.includes(char)) {
                found.push(char);
            }
        }
    }
    return found.length;
}