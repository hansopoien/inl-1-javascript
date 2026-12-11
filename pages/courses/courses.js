const initApp = () => {
  courses = getFromStorage("courses");
  const ul = displayCourses(courses);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
