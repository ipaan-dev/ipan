
const group = document.getElementById("fillLines");

// Membuat garis-garis pengisi love
for (let i = 0; i < 35; i++) {

  const line = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "line"
  );

  const y = 15 + i * 7;

  line.setAttribute("x1", "0");
  line.setAttribute("y1", y);

  line.setAttribute("x2", "300");
  line.setAttribute("y2", y);

  line.setAttribute("class", "fill-line");

  line.style.animationDelay =
    (3 + i * 0.12) + "s";

  group.appendChild(line);
}
