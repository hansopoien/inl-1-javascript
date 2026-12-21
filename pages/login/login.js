const initApp = () => {
  const h2 = document.querySelector("h2");
  const form = document.querySelector("form");
  const buttonLogout = document.querySelector("#logout");
  const linkNewAccount = document.querySelector("#new-account");

  const currentUserEmail = localStorage.getItem("currentUserEmail");

  const getUsers = () => JSON.parse(localStorage.getItem("users") ?? "[]");

  let user = getUsers().find((user) => user.email === currentUserEmail);

  const updateView = () => {
    h2.textContent = user ? `Hej ${user.name}!` : "Logga in";
    form.hidden = user;
    buttonLogout.hidden = !user;
    linkNewAccount.hidden = user;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = Object.fromEntries(new FormData(form));

    const matchingUser = getUsers().find(
      (user) =>
        user.email === formData.email && user.password === formData.password,
    );

    if (!matchingUser) {
      h2.textContent = "Fel e-postadress eller lösenord";
      return;
    }

    user = matchingUser;
    localStorage.setItem("currentUserEmail", user.email);
    form.reset();
    updateView();
  });

  buttonLogout.addEventListener("click", () => {
    localStorage.removeItem("currentUserEmail");
    user = undefined;
    updateView();
  });

  updateView();
};

document.addEventListener("DOMContentLoaded", initApp);
