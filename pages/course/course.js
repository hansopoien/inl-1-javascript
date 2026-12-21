const initApp = () => {
  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");
  const courseNumber = parseInt(location.search.split("=")[1]);
  const course = courses.find((course) => course.courseNumber === courseNumber);
  const users = JSON.parse(localStorage.getItem("users") ?? "[]");
  const currentUserEmail = localStorage.getItem("currentUserEmail") ?? "[]";
  const user = users.find((user) => user.email === currentUserEmail);

  const h2 = document.querySelector("h2");
  const h3 = document.querySelector("h3");
  const ul = document.querySelector("ul");
  const button = document.querySelector("button");

  const updateUI = () => {
    const isBooked =
      user?.enrolledCourses?.includes(course.courseNumber) ?? false;

    h3.hidden = !isBooked && user;
    h3.innerText = !user
      ? "Logga in för att boka kursen!"
      : "Du är bokad på denna kurs!";
    button.hidden = !user || user.admin === true || isBooked;
  };

  if (!course) {
    h2.innerText = "Kursen hittades inte.";
    return;
  }

  updateUI();

  h2.innerText = `Här har du kursen: ${course.title}!`;

  Object.entries(course).forEach(([key, value]) => {
    const li = document.createElement("li");
    li.innerText = `${key} ${value}`;
    ul.appendChild(li);
  });

  button.addEventListener("click", () => {
    if (user.enrolledCourses.includes(course.courseNumber)) return;

    user.enrolledCourses.push(course.courseNumber);
    localStorage.setItem("users", JSON.stringify(users));
    updateUI();
  });
};

document.addEventListener("DOMContentLoaded", initApp);
