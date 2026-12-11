console.log("courses page");

const initApp = () => {
  courses = coursesData;
  const ul = displayCourses(courses);
  console.log(ul);
  document.body.appendChild(ul);
};

document.addEventListener("DOMContentLoaded", initApp);
