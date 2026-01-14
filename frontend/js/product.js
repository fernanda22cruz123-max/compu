document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".productcontent");

  
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add("visible");
      card.style.animation = "aparecer 0.6s ease forwards";
    }, i * 200); 
  });
});


