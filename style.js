// alert("chào mừng đã đến với bình nguyên vô tận")

// console.log("hi guys")

// const meButton = document.querySelector(".button-me")
// meButton.addEventListener("click", () => {
//     alert("Xin chào! Mình là Trọng Phúc 👋");
// });
 
// const famylyButton = document.querySelector(".button-family")
// famylyButton.addEventListener("click", () => {
//     alert("đây là gia đình mình 👋");
// });

const meButton = document.querySelector(".button-me");
const familyButton = document.querySelector(".button-family");

const nameElement = document.querySelector(".name");
const jobElement = document.querySelector(".job");
const avatar = document.querySelector(".avatar-container img");

meButton.addEventListener("click", () => {
    nameElement.textContent = "Trọng Phúc";
    jobElement.textContent = "Học sinh";
    avatar.src = "me.jpg";
});

familyButton.addEventListener("click", () => {
    nameElement.textContent = "Gia đình tôi";
    jobElement.textContent = "Tôi yêu gia đình";
    avatar.src = "family.jpeg";
});