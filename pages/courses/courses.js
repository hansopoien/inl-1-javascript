console.log("courses page");

const initApp = () => {
  const ul = displayCourses();
  console.log(ul);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
