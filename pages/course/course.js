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

  const legend = document.querySelector("main legend");
  const image = document.querySelector("img");
  const h3 = document.querySelector("h3");
  const courseNumberElement = document.querySelector("#course-number");
  const durationDays = document.querySelector("#duration-days");
  const startDate = document.querySelector("#start-date");
  const endDate = document.querySelector("#end-date");
  const classRoom = document.querySelector("#class-room");
  const remote = document.querySelector("#remote");
  const price = document.querySelector("#price");
  const description = document.querySelector("#description");
  const buttonClassroom = document.querySelector("#button-class-room");
  const buttonRemote = document.querySelector("#button-remote");

  if (!course) {
    legend.innerText = "--- Kursen hittades inte. ---";
    return;
  }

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

  legend.innerText = course.title;
  image.src = course.imageUrl;
  image.alt = course.title;
  description.innerText = `Info om kursen: ${course.description ?? "Oklart"}`;
  courseNumberElement.innerText = `Kursnummer: ${course.courseNumber}`;
  durationDays.innerText = `Antal kursdagar: ${course.durationDays}`;
  startDate.innerText = `Startdatum: ${course.startDate ?? "Oklart"}`;
  endDate.innerText = `Slutdatum: ${course.endDate ?? "Oklart"}`;
  price.innerText = `Pris: ${course.price}`;

  classRoom.hidden = course.classRoom === false;
  classRoom.innerText = course.classRoom
    ? "Kursen finns som klassrumsundervisning"
    : "Klassrumsundervisning: Oklart";

  remote.hidden = course.remote === false;
  remote.innerText = course.remote
    ? "Kursen finns som distansundervisning"
    : "Distansundervisning: Oklart";

  buttonClassroom.addEventListener("click", () => bookCourse(false));
  buttonRemote.addEventListener("click", () => bookCourse(true));

  if (user?.admin) {
    document.querySelector("#fieldset-admin").hidden = false;

    users
      .filter((user) => findBooking(user))
      .forEach((user) => {
        const booking = findBooking(user);
        const format = booking.remote ? "Distans" : "Klassrum";
        const li = document.createElement("li");
        li.innerText = `Namn: ${user.name}. Email: ${user.email}. Mobilnummer: ${user.mobileNumber}. Adress: ${user.address.streetAddress} ${user.address.postalCode} ${user.address.city}. Klasstyp: ${format}.`;
        document.querySelector("#enrolled-course-users").appendChild(li);
      });
  }
};

document.addEventListener("DOMContentLoaded", initApp);
