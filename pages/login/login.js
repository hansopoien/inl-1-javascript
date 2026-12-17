const initApp = () => {
  const h2 = document.querySelector("h2");
  const form = document.querySelector("form");
  const inputEmail = document.querySelector("#email");
  const inputPassword = document.querySelector("#password");
  const buttonLogin = document.querySelector("#login");
  const buttonLogout = document.querySelector("#logout");

  const currentUserEmail = localStorage.getItem("currentUserEmail");

  if (currentUserEmail) {
    console.log("ja");
  } else {
    console.log("nej");
  }
};

document.addEventListener("DOMContentLoaded", initApp);
