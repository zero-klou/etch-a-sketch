const controlButton = document.querySelector(".control-button");
const wall = document.querySelector(".wall");

controlButton.addEventListener("click", () => {
	const rowsCount = document.querySelector(".rows").value;
	const colsCount = document.querySelector(".cols").value;
	const rows = [];

	if (rowsCount > 100 || colsCount > 100) {
		alert("< 100 plz");
		return;
	}

	for (let i = 0; i < rowsCount; i++) {
		const row = document.createElement("div");
		row.setAttribute("class", "row");
		for (let j = 0; j < colsCount; j++) {
			const el = document.createElement("div");
			el.setAttribute("class", "el");
			row.appendChild(el);
		}
		rows.push(row);
	}

	wall.replaceChildren(...rows);
});

document.addEventListener("mousedown", () => {
	wall.addEventListener("mouseover", fillEl);
});

document.addEventListener("mouseup", () => {
	wall.removeEventListener("mouseover", fillEl);
});

function fillEl(event) {
	target = event.target;
	if (!target.className.split(" ").includes("el")) return;
	target.style.backgroundColor = "black";
}
