document.addEventListener('DOMContentLoaded', function() {
    const inputText = document.getElementById('input-text');
    const outputText = document.getElementById('output-text');
    const scrambleBtn = document.getElementById('scramble-btn');
    
    // Define character substitutions (more comprehensive mapping)
    const charSubstitutions = {
        'a': '4',
        'e': '3',
        'i': '1',
        'o': '0',
        's': '5',
        't': '7',
        'g': '9',
        'l': '1',
        'b': '8',
        'z': '2',
        'c': 'C',
        'h': 'H',
        'u': 'U',
        'n': 'N',
        'r': 'R',
        'w': 'W',
        'v': 'V',
        'f': 'F',
        'y': 'Y',
        'd': 'D',
        'm': 'M',
        'p': 'P'
    };
    
    // Function to scramble a single word
    function scrambleWord(word) {
        // Process each character in the word
        let scrambledWord = '';
        for (let i = 0; i < word.length; i++) {
            const char = word[i].toLowerCase();
            // If character is in substitution map, use substitution; otherwise uppercase
            if (charSubstitutions[char]) {
                scrambledWord += charSubstitutions[char];
            } else {
                scrambledWord += word[i].toUpperCase();
            }
        }
        return scrambledWord;
    }
    
    // Function to scramble a full sentence
    function scrambleSentence(sentence) {
        // Split the sentence into words while preserving spaces and punctuation
        return sentence.replace(/\b\w+\b/g, function(word) {
            // Only scramble if it's a word (contains letters)
            if (/[a-zA-Z]/.test(word)) {
                return scrambleWord(word);
            }
            return word;
        });
    }
    
    // Event listener for the scramble button
    scrambleBtn.addEventListener('click', function() {
        const input = inputText.value;
        if (input.trim() === '') {
            outputText.value = 'Please enter some text to scramble.';
            return;
        }
        
        const scrambled = scrambleSentence(input);
        outputText.value = scrambled;
    });
    
    // Also scramble when pressing Ctrl+Enter in the input field
    inputText.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            scrambleBtn.click();
        }
    });
});