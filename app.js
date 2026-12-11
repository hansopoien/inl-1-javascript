const initApp = () => {
  const courses = coursesData;

  const ul = displayCourses(courses, false);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
