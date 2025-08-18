//  var swiper = new Swiper(".mySwiper", {
//       slidesPerView: 1,
//       spaceBetween: 30,
//       keyboard: {
//         enabled: true,
//       },
//       pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//       },
//       navigation: {
//         nextEl: ".swiper-button-next",
//         prevEl: ".swiper-button-prev",
//       },
//     });

    const dropMenu = document.querySelectorAll(".dropMenu")
const plus = document.querySelectorAll(".plus")

// plus.addEventListener("click", () => {
//   // dropMenu.classList.toggle("closed")
//   // console.log(dropMenu.classList.toggle("closed"));
//   // dropMenu.classList.toggle("rotate")
//   // plus.style.transform = "rotate(45deg)"
//   console.log(dropMenu);

// })
console.log(plus);

plus.forEach((item) => {
  item.addEventListener("click", () => {
    let black = item.parentElement.parentElement.lastElementChild
    black.classList.toggle("closed")
    item.classList.toggle("rotate")
  })
})