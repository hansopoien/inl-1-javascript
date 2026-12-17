const initApp = () => {
  const courses = getFromStorage("courses");
  const courseNumber = parseInt(location.search.split("=")[1]);
  const course = courses.find((course) => course.courseNumber === courseNumber);

  const h2 = document.querySelector("h2");
  const ul = document.querySelector("ul");

  h2.innerText = `Här har du kursen: ${course.title}!`;

  Object.entries(course).forEach(([key, value]) => {
    const li = document.createElement("li");
    li.innerText = `${key} ${value}`;
    ul.appendChild(li);
  });
};

document.addEventListener("DOMContentLoaded", initApp);
