const initApp = () => {
  const courses = getFromStorage("courses");
  const courseNumber = parseInt(location.search.split("=")[1]);
  const course = getCourse(courses, courseNumber);
  document.body.appendChild(displayCourse(course));
};

document.addEventListener("DOMContentLoaded", initApp);
