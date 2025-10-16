const form = document.getElementById("studentForm");
const cardContainer = document.getElementById("cardContainer");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const subject = document.getElementById("subject").value;
  const course = document.getElementById("course").value;
  const grade = document.getElementById("grade").value;
  const idNumber = document.getElementById("idNumber").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;

  // Create student card
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${name}</h3>
    <p><strong>Subject:</strong> ${subject}</p>
    <p><strong>Course:</strong> ${course}</p>
    <p><strong>Grade:</strong> ${grade}</p>
    <p><strong>ID Number:</strong> ${idNumber}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Email:</strong> ${email}</p>
  `;

  cardContainer.appendChild(card);
  form.reset();
});
