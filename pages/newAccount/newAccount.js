const initApp = () => {
  const h2 = document.querySelector("h2");
  const form = document.querySelector("form");

  const getUsers = () => JSON.parse(localStorage.getItem("users") ?? "[]");

  h2.textContent = "Fyll i dina uppgifter";

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = Object.fromEntries(new FormData(form));
    const users = getUsers();

    const emailExists = users.some(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase(),
    );

    if (emailExists) {
      h2.textContent = "Det finns redan ett konto med den e-postadressen.";
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      h2.textContent = "Lösenorden matchar inte.";
      form.elements.namedItem("confirmPassword").focus();
      return;
    }

    const newUser = {
      name: formData.name,
      address: {
        streetAddress: formData.streetAddress,
        postalCode: formData.postalCode,
        city: formData.city,
      },
      email: formData.email,
      password: formData.password,
      mobileNumber: formData.mobileNumber,
      enrolledCourses: [],
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    form.reset();
    form.hidden = true;
    h2.textContent = "Ditt konto har skapats!";
  });
};

document.addEventListener("DOMContentLoaded", initApp);
