let width = 8;
let height = 8;
let character = "#";
let text = "";
let first_character = "";

for (let counter = 0; counter < height; counter++) {
    
    for (let counter1 = 0; counter1 < width; counter1++) {
        text += character
        if (character == "#") {
            character = ' ';
            continue;
        }
        else if (character == " ") {
            character = '#';
            continue;
        }

    }
    console.log(text)
    text = ""
    if (character == "#") {
            character = ' ';
            continue;
    }
    else if (character == " ") {
            character = '#';
            continue;
    }
}
