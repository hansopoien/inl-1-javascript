const initApp = () => {
  courses = coursesData;
  const ul = displayCourses(courses);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
