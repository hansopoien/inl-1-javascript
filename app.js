const initApp = () => {
  if (localStorage.getItem("courses") === null)
    localStorage.setItem("courses", JSON.stringify(coursesData));

  if (localStorage.getItem("users") === null)
    localStorage.setItem("users", JSON.stringify(usersData));

  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

  const ul = document.querySelector("ul");

  courses.forEach((course) => {
    if (course.popular) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.innerText = course.title;
      a.href = `/pages/course/course.html?courseNumber=${course.courseNumber}`;

      li.appendChild(a);
      ul.appendChild(li);
    }
  });
};

document.addEventListener("DOMContentLoaded", initApp);
