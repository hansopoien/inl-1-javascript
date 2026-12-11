const initApp = () => {
  const courses = coursesData;
  const users = usersData;
  initializeLocalStorage(courses, users);

  const ul = displayCourses(courses, true);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
