const initApp = () => {
  const ul = displayCourses(false);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
