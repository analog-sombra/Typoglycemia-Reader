# Sentence Scrambler

This is a web application that scrambles sentences using a technique that replaces certain letters with numbers while keeping the first and last letters of each word intact. This leverages human pattern recognition to create text that is still readable but disguised.

## Features

- Replaces specific letters with numbers: a→4, e→3, i→1, o→0, s→5, t→7, g→9, l→1, b→8, z→2
- Converts other letters to uppercase
- Does not preserve original letter casing
- Works with any sentence or text input
- Responsive design that works on desktop and mobile devices

## How It Works

The scrambler replaces specific letters with numbers (a→4, e→3, i→1, o→0, s→5, t→7, g→9, l→1, b→8, z→2) and converts all other letters to uppercase. This creates a disguised but still readable text that leverages human pattern recognition.

For example:
- Input: "Accept the situation and move on with smile no matter whatever the smile is real or fake because no one really cares"
- Output: "4CC3P7 7H3 517U4710N 4ND M0V3 0N W17H 5M1L3 N0 M4773R WH473V3R 7H3 5M1L3 15 R34L 0R F4K3 B3C4U53 N0 0N3 R34LLY C4R35"

## Usage

1. Open `index.html` in your web browser or serve it using a local server
2. Enter your sentence in the input text area
3. Click the "Scramble Text" button or press Ctrl+Enter
4. The scrambled result will appear in the output text area

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling for the application
- `script.js` - Core scrambling logic