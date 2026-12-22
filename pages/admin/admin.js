const initApp = () => {
  const currentUserEmail = localStorage.getItem("currentUserEmail");
  const users = JSON.parse(localStorage.getItem("users") ?? "[]");
  const user = users.find((user) => user.email === currentUserEmail);

  if (!currentUserEmail || user?.admin !== true) {
    document.querySelector("h3").hidden = false;
    return;
  }

  document.querySelector("main").hidden = false;

  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.elements;

    const formData = Object.fromEntries(new FormData(form));
    const title = formData.title;
    const courseNumber = parseInt(formData.courseNumber);
    const durationDays = parseInt(formData.durationDays);
    const price = parseInt(formData.price);

    const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

    if (courses.some((course) => course.courseNumber === courseNumber))
      return alert(`Kursnumret: (${courseNumber}) används redan.`);

    courses.push({
      title: title,
      courseNumber: courseNumber,
      durationDays: durationDays,
      price: price,
      imageUrl: "/assets/images/wireframe-webb.webp",
    });

    localStorage.setItem("courses", JSON.stringify(courses));
    form.reset();
  });
};

document.addEventListener("DOMContentLoaded", initApp);
