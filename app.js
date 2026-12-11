const initApp = () => {
  initializeLocalStorage(coursesData, usersData);

  const courses = getFromStorage("courses");

  const ul = displayCourses(courses, true);
  document.body.appendChild(ul);

  const user = getCurrentUser();
  console.log(user);

  // if (login("erik@example.com", "abc002")) {
  //   console.log(`Du är nu inloggad ${user.name}!`);
  // } else {
  //   console.log("Fel e-post eller lösenord.");
  // }

  // logout();

  document.body.appendChild(createLoginForm());
};

document.addEventListener("DOMContentLoaded", initApp);
