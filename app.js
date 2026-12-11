const initApp = () => {
  const courses = coursesData;

  const ul = displayCourses(courses, true);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
