const initApp = () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = Object.fromEntries(new FormData(form));

    const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

    if (courses.some((course) => course.courseNumber === formData.number)) {
      alert("Kursnumret används redan.");
      return;
    }

    courses.push({
      title: formData.title,
      courseNumber: formData.number,
      durationDays: formData.duration,
      price: formData.price,
    });

    localStorage.setItem("courses", JSON.stringify(courses));
    form.reset();
  });
};

document.addEventListener("DOMContentLoaded", initApp);
