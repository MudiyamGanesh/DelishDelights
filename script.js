document.getElementById("changeButton").addEventListener("click", function () {
  // 1. Select by ID
  const header = document.getElementById("mainHeader");
  header.innerText = "Header Changed!";

  // 2. Select by Class (first element) using querySelector
  const firstParagraph = document.querySelector(".text");
  firstParagraph.innerText = "First paragraph updated!";

  // 3. Select all elements with class 'text' using querySelectorAll
  const allParagraphs = document.querySelectorAll(".text");
  allParagraphs.forEach((p, index) => {
    p.classList.add("highlight"); // Add highlight class
    p.innerText = `Paragraph ${index + 1} updated!`;
  });
});
