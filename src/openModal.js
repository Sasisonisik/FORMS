const overlay = document.querySelector(".overlay");
const openButton = document.querySelector(".open");
const closeModal = document.querySelector(".Cancel");

function modalTriger() {
    console.log("tyty");
    
  overlay.classList.toggle("closed");
}

openButton.addEventListener("click", modalTriger);
closeModal.addEventListener("click", modalTriger);
