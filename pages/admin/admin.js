const initApp = () => {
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

    if (courses.some((course) => course.courseNumber === courseNumber)) {
      alert(`Kursnumret: (${courseNumber}) används redan.`);
    } else {
      courses.push({
        title: title,
        courseNumber: courseNumber,
        durationDays: durationDays,
        price: price,
      });

      localStorage.setItem("courses", JSON.stringify(courses));
      form.reset();
    }
  });
};

document.addEventListener("DOMContentLoaded", initApp);
