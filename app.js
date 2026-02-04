const $textArea = document.querySelector("textarea");
const $char = document.querySelector("#charCount");
const $words = document.querySelector("#wordCount");
const $sent = document.querySelector("#sentenceCount");
const $excludeSpaces = document.querySelector(
	".excludeSpaces input[type='checkbox']",
);

function countChar() {
	let charCount = $textArea.value.length;
	
	if ($excludeSpaces.checked) {
		charCount = $textArea.value.replace(/\s/g, "").length;
	}

	if (charCount < 10) {
		$char.textContent = "0" + charCount;
	} else {
		$char.textContent = charCount;
	}
}
function countWords() {
	let totalWords = 0;
	if ($textArea.value.trim() == "") {
		$words.textContent = "00";
		return;
	}
	const words = $textArea.value.trim().split(/\s+/);
	totalWords = words.length;

	if (totalWords < 10) {
		$words.textContent = "0" + totalWords;
	} else {
		$words.textContent = totalWords;
	}
	console.log(totalWords);
}
function countSent() {
	let totalSent = 0;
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
		$sent.textContent = totalSent;
	}
}
$textArea.addEventListener("input", (e) => {
	countChar();
	countWords();
	countSent();
});

// Add event listener to the "Exclude Spaces" checkbox
$excludeSpaces.addEventListener("change", () => {
	countChar();
});
