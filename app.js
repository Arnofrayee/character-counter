const $textArea = document.querySelector("textarea");
const $char = document.querySelector("#charCount");
const $words = document.querySelector("#wordCount");
const $sent = document.querySelector("#sentenceCount");

function countChar() {
	if ($textArea.value.length < 10) {
		$char.textContent = "0" + $textArea.value.length;
	} else {
		$char.textContent = $textArea.value.length;
	}
}
function countWords() {
	let totalWords = "1";
	if ($textArea.value == "") {
		$words.textContent = "00";
	}
	for (let i = 0; i < $textArea.value.length; i++) {
		if ($textArea.value[i] == " " && $textArea.value[i - 1] != " ") {
			totalWords++;
		}
	}
	if (totalWords < 10) {
		$words.textContent = "0" + totalWords;
	} else {
		$words.textContent = totalWords;
	}
	console.log(totalWords);
}
function countSent() {
	let totalSent = "";
	for (let i = 0; i < $textArea.value.length; i++) {
		if (
			($textArea.value[i] == "." && $textArea.value[i - 1] != ".") ||
			($textArea.value[i] == "?" && $textArea.value[i - 1] != "?") ||
			($textArea.value[i] == "!" && $textArea.value[i - 1] != "!")
		) {
			totalSent++;
		}
	}
	if (totalSent < 10) {
		$sent.textContent = "0" + totalSent;
	} else {
		$words.textContent = totalSent;
	}
}
$textArea.addEventListener("input", (e) => {
	countChar();
	countWords();
	countSent();
});
