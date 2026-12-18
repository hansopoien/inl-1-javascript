const initApp = () => {
  const h2 = document.querySelector("h2");
  const form = document.querySelector("form");
  const inputEmail = document.querySelector("#email");
  const inputPassword = document.querySelector("#password");
  const buttonLogin = document.querySelector("#login");
  const buttonLogout = document.querySelector("#logout");
  let user;

  const determineElementContent = () => {
    const currentUserEmail = localStorage.getItem("currentUserEmail");
    if (currentUserEmail) {
      h2.innerText = `Hej ${user.name}!`;
    } else {
      h2.innerText = "Logga in";
    }
    buttonLogout.hidden = !currentUserEmail;
    form.hidden = currentUserEmail;
  };

  determineElementContent();

  buttonLogin.addEventListener("click", (e) => {
    e.preventDefault();
    let users;
    if (!localStorage.getItem("users")) {
      users = [];
    } else {
      users = JSON.parse(localStorage.getItem("users"));
    }
    user = users.find((user) => {
      return (
        user.email === inputEmail.value && user.password === inputPassword.value
      );
    });

    if (!user) return;
    localStorage.setItem("currentUserEmail", user.email);
    determineElementContent();
  });

  buttonLogout.addEventListener("click", () => {
    localStorage.removeItem("currentUserEmail");
    user = false;
    determineElementContent();
  });
};

document.addEventListener("DOMContentLoaded", initApp);
