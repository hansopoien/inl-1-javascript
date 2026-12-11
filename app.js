const initApp = () => {
  initializeLocalStorage(coursesData, usersData);

  const courses = getFromStorage("courses");

  const ul = displayCourses(courses, true);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
