const initApp = () => {
  const ul = document.querySelector("ul");
  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

  courses.forEach((course) => {
    const li = document.createElement("li");
    li.textContent = course.title;
    const link = document.createElement("a");
    link.textContent = "Länk till kursen";
    link.href = `/pages/course/course.html?courseNumber=${course.courseNumber}`;
    li.appendChild(link);
    ul.appendChild(li);
  });
};

document.addEventListener("DOMContentLoaded", initApp);
