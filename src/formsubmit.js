const form = document.querySelector(".addstud");
const last = document.querySelector(".last");

function onSub(event) {
  event.preventDefault();
  const data = new FormData(form);
  const tr = document.createElement("tr");
  const Surname = document.createElement("td");
  Surname.textContent = data.get("surname");
  const Name = document.createElement("td");
  Name.textContent = data.get("name");
  const Math = document.createElement("td");

  if (data.get("math")) {
    Math.classList.add("green");
  } else {
    Math.classList.add("red");
  }
  const Phy = document.createElement("td");
  const Eng = document.createElement("td");
  const IT = document.createElement("td");
  tr.append(Surname, Name, Math, Phy, Eng, IT);
  last.before(tr);
}

form.addEventListener("submit", onSub);
