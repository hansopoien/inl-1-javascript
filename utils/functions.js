const getFromStorage = (key) => {
  let items;
  if (!localStorage.getItem(key)) {
    items = [];
  } else {
    items = JSON.parse(localStorage.getItem(key));
  }
  return items;
};

const addToStorage = (item, key) => {
  const items = getFromStorage(key);
  items.push(item);
  localStorage.setItem(key, JSON.stringify(items));
};

const getCurrentUser = () => {
  const email = localStorage.getItem("currentUserEmail");

  if (email === null) return null;

  const users = getFromStorage("users");
  return users.find((user) => user.email === email) ?? null;
};

const login = (userEmail, password) => {
  const users = getFromStorage("users");

  const user = users.find(
    (user) => user.email === userEmail && user.password === password,
  );

  if (!user) return false;

  localStorage.setItem("currentUserEmail", user.email);
  return true;
};

const logout = () => {
  localStorage.removeItem("currentUserEmail");
};

const initializeLocalStorage = (coursesData, usersData) => {
  if (localStorage.getItem("courses") === null) {
    localStorage.setItem("courses", JSON.stringify(coursesData));
  }

  if (localStorage.getItem("users") === null) {
    localStorage.setItem("users", JSON.stringify(usersData));
  }
};

const createList = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
};

const createLink = (text, courseNumber) => {
  const link = document.createElement("a");
  link.textContent = text;
  link.href = `/pages/course/course.html?courseNumber=${courseNumber}`;
  return link;
};

const getCourse = (courses, courseNumber) => {
  const course = courses.find((course) => course.courseNumber === courseNumber);
  return course;
};

const displayCourse = (course) => {
  const ul = document.createElement("ul");
  Object.entries(course).forEach(([key, value]) => {
    const li = createList(`${key}: ${value}`);
    ul.appendChild(li);
  });
  return ul;
};

const displayCourses = (courses, isPopular) => {
  const ul = document.createElement("ul");

  courses.forEach((course) => {
    if (isPopular !== undefined && course.popular !== isPopular) return;
    const li = createList(course.title);
    const link = createLink("Länk till Kursen", course.courseNumber);
    li.appendChild(link);
    ul.appendChild(li);
  });
  return ul;
};

const createLoginForm = () => {
  const container = document.createElement("div");

  const paragraph = document.createElement("p");
  paragraph.setAttribute("role", "status");

  const form = document.createElement("form");

  const emailLabel = document.createElement("label");
  emailLabel.textContent = "E-post";

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.name = "email";
  emailInput.required = true;
  emailLabel.appendChild(emailInput);

  const passwordLabel = document.createElement("label");
  passwordLabel.textContent = "Lösenord";

  const passwordInput = document.createElement("input");
  passwordInput.type = "password";
  passwordInput.name = "password";
  passwordInput.required = true;
  passwordLabel.appendChild(passwordInput);

  const loginButton = document.createElement("button");
  loginButton.type = "submit";
  loginButton.textContent = "Logga in";

  const logoutButton = document.createElement("button");
  logoutButton.type = "button";
  logoutButton.textContent = "Logga ut";

  const updateParagraph = () => {
    const user = getCurrentUser();

    paragraph.textContent = user
      ? `Inloggad som ${user.name}`
      : "Du är inte inloggad.";

    if (user !== null) form.hidden;
    if (user === null) logoutButton.hidden;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const success = login(emailInput.value.trim(), passwordInput.value);

    if (success) {
      form.reset();
      updateParagraph();
    } else {
      paragraph.textContent = "Fel e-post eller lösenord.";
    }
  });

  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("currentUserEmail");
    updateParagraph();
  });

  form.append(emailLabel, passwordLabel, loginButton);
  container.append(paragraph, form, logoutButton);

  updateParagraph();

  return container;
};
