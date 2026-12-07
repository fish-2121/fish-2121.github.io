const encryptedWordBox = document.getElementById("encryptedWord");
const button = document.getElementById("button");
const textBox = document.getElementById("textBox");
const shiftButton = document.getElementById("shiftButton");
const shiftTextBox = document.getElementById("shiftTextBox");
const correctCounter = document.getElementById("correctCounter");

const keyLetters = [document.getElementById("a"), document.getElementById("b"), document.getElementById("c"), document.getElementById("d"), document.getElementById("e"), document.getElementById("f"), document.getElementById("g"), document.getElementById("h"), document.getElementById("i"), document.getElementById("j"), document.getElementById("k"), document.getElementById("l"), document.getElementById("m"), document.getElementById("n"), document.getElementById("o"), document.getElementById("p"), document.getElementById("q"), document.getElementById("r"), document.getElementById("s"), document.getElementById("t"), document.getElementById("u"), document.getElementById("v"), document.getElementById("w"), document.getElementById("x"), document.getElementById("y"), document.getElementById("z")];

let shift = 1;
let words = ["hi", "hello", "goodbye", "cake", "pizza", "computer science"];
let encryptedWord = "";

let counter = 0;

window.onload = loaded;


function loaded() {
	shiftTextBox.value = shift;
	changeTable();
	encryptWord(words[Math.floor(Math.random() * words.length)]);
}

function encryptWord(word) {
	let newWord = "";
	
	for (let i = 0; i < word.length; i++) {
		let letter = word[i];

		if (letter != " ") {
			let newCharIndex = letter.charCodeAt() + shift;
			
			if (newCharIndex > 122) {
				newCharIndex = 96 + (newCharIndex - 122);
				newWord += String.fromCharCode(newCharIndex);
			} else {
				newWord += String.fromCharCode(newCharIndex);
			}
		} else {
			newWord += " ";
		}
	}
	
	encryptedWord = newWord;
	encryptedWordBox.innerHTML = encryptedWord;
}

function unencryptWord() {
	let newWord = "";
	
	for (let i = 0; i < encryptedWord.length; i++) {
		let letter = encryptedWord[i];
		if (letter != " ") {	
			let newCharIndex = letter.charCodeAt() - shift;
	
			if (newCharIndex < 97) {
				newCharIndex = 122 + (newCharIndex - 96);
				newWord += String.fromCharCode(newCharIndex);
			} else {
				newWord += String.fromCharCode(newCharIndex);
			}
		} else {
			newWord += " ";
		}
	}
	return newWord;
}

function submit() {
	let input = textBox.value;
	textBox.value = "";

	if (input.toLowerCase() == unencryptWord()) {
		alert("correct!");
		counter++;
		correctCounter.innerHTML = counter;
		encryptWord(words[Math.floor(Math.random() * words.length)]);
	} else {
		alert("false");
	}
	
}

function submitShift() {
	let input = Number(shiftTextBox.value);
	if (input < 0 || input > 25) {
		alert("shift should be between 0 and 25");
		shiftTextBox.value = shift;
	} else {
		encryptedWord = unencryptWord();
		shift = input;
		encryptWord(encryptedWord);
		changeTable();
	}
}

function changeTable() {
	for (let i = 0; i < keyLetters.length; i++) {
		let box = keyLetters[i];
		let newCharIndex = 97+i+shift;
		
		if (newCharIndex > 122) {
			newCharIndex = 96 + (newCharIndex - 122);
			box.innerHTML = String.fromCharCode(newCharIndex);
		} else {
			box.innerHTML = String.fromCharCode(newCharIndex);
		}
	}
}