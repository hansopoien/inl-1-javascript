const initApp = () => {
  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");
  const courseNumber = parseInt(location.search.split("=")[1]);
  const course = courses.find((course) => course.courseNumber === courseNumber);
  const users = JSON.parse(localStorage.getItem("users") ?? "[]");
  const currentUserEmail = localStorage.getItem("currentUserEmail") ?? "[]";
  const user = users.find((user) => user.email === currentUserEmail);
  const enrolledCourseUsers = users.filter((user) =>
    user.enrolledCourses?.includes(courseNumber),
  );

  const h2 = document.querySelector("h2");
  const h3 = document.querySelector("h3");
  const buttonClassroom = document.querySelector("#classroom");
  const buttonRemote = document.querySelector("#remote");

  const handleList = (id, text) => {
    const li = document.createElement("li");
    li.innerText = text;
    document.querySelector(`#${id}`).appendChild(li);
  };

  const updateUI = () => {
    const isBooked =
      user?.enrolledCourses?.includes(course.courseNumber) ?? false;

    h3.hidden = !isBooked && user;
    h3.innerText = !user
      ? "Logga in för att boka kursen!"
      : "Du är bokad på denna kurs!";
    buttonClassroom.hidden =
      !user || user.admin || isBooked || course.classRoom === false;
    buttonRemote.hidden =
      !user || user.admin || isBooked || course.remote === false;
  };

  if (!course) {
    h2.innerText = "Kursen hittades inte.";
    return;
  }

  updateUI();

  h2.innerText = `Här har du kursen: ${course.title}!`;

  Object.entries(course).forEach(([key, value]) => {
    handleList("course-data", `${key} ${value}`);
  });

  buttonClassroom.addEventListener("click", () => {
    if (user.enrolledCourses.includes(course.courseNumber)) return;

    user.enrolledCourses.push(course.courseNumber);
    localStorage.setItem("users", JSON.stringify(users));
    updateUI();
  });

  if (user.admin)
    enrolledCourseUsers.forEach((user) => {
      handleList(
        "enrolled-course-users",
        `${user.name} ${user.email} ${user.mobileNumber} ${user.address.streetAddress} ${user.address.postalCode} ${user.address.city}`,
      );
    });
};

document.addEventListener("DOMContentLoaded", initApp);
