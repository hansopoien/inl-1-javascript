const initApp = () => {
  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");
  const courseNumber = parseInt(location.search.split("=")[1], 10);
  const course = courses.find((course) => course.courseNumber === courseNumber);
  const users = JSON.parse(localStorage.getItem("users") ?? "[]");
  const currentUserEmail = localStorage.getItem("currentUserEmail");
  const user = users.find((user) => user.email === currentUserEmail);

  const findBooking = (user) =>
    user?.enrolledCourses?.find(
      (booking) => booking.courseNumber === courseNumber,
    );

  const h2 = document.querySelector("h2");
  const h3 = document.querySelector("h3");
  const buttonClassroom = document.querySelector("#classroom");
  const buttonRemote = document.querySelector("#remote");

  if (!course) {
    h2.innerText = "Kursen hittades inte.";
    return;
  }

  const handleList = (id, text) => {
    const li = document.createElement("li");
    li.innerText = text;
    document.querySelector(`#${id}`).appendChild(li);
  };

  const validateButtonVisibility = (button, canBook, formatAvailable) => {
    button.hidden = !canBook || !formatAvailable;
  };

  const updateUI = () => {
    const canBook = user && !user.admin && !findBooking(user);

    h3.hidden = user && !findBooking(user);

    if (!user) {
      h3.innerText = "Logga in för att boka kursen!";
    } else if (findBooking(user)) {
      const format = findBooking(user).remote ? "på distans" : "i klassrum";
      h3.innerText = `Du är bokad på denna kurs ${format}.`;
    }

    validateButtonVisibility(buttonClassroom, canBook, course.classRoom);
    validateButtonVisibility(buttonRemote, canBook, course.remote);
  };

  const bookCourse = (remote) => {
    if (!user || user.admin || findBooking(user)) return;

    user.enrolledCourses.push({ courseNumber: course.courseNumber, remote });
    localStorage.setItem("users", JSON.stringify(users));
    updateUI();
  };

  updateUI();

  h2.innerText = `Här har du kursen: ${course.title}!`;

  Object.entries(course).forEach(([key, value]) => {
    handleList("course-data", `${key} ${value}`);
  });

  buttonClassroom.addEventListener("click", () => bookCourse(false));
  buttonRemote.addEventListener("click", () => bookCourse(true));

  if (user?.admin) {
    users
      .filter((user) => findBooking(user))
      .forEach((user) => {
        const booking = findBooking(user);
        const format = booking.remote ? "Distans" : "Klassrum";
        handleList(
          "enrolled-course-users",
          `${user.name} ${user.email} ${user.mobileNumber} ${user.address.streetAddress} ${user.address.postalCode} ${user.address.city} ${format}`,
        );
      });
  }
};

document.addEventListener("DOMContentLoaded", initApp);
