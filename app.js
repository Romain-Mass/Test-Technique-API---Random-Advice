const $citationText = document.getElementById("citationText");
const $randomCitations = document.getElementById("randomCitations");
const $adviceId = document.getElementById("adviceId");
const $btn = document.querySelector(".btn");

async function getRandomCitations() {
	const response = await fetch("https://api.adviceslip.com/advice");
	const data = await response.json();
	$citationText.textContent = data.slip.advice;
	$adviceId.textContent = data.slip.id;
}

$btn.addEventListener("click", () => {
	getRandomCitations();
});
