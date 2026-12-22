const initApp = () => {
  const fieldset = document.querySelector(".section-courses");
  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

  courses.forEach((course) => {
    const card = document.createElement("fieldset");
    const legend = document.createElement("legend");
    const image = document.createElement("img");
    const container = document.createElement("div");
    const startDate = document.createElement("h4");
    const price = document.createElement("h4");
    const a = document.createElement("a");

    legend.innerText = course.title;

    image.src = course.imageUrl;
    image.alt = course.title;
    image.width = 100;
    image.height = 100;

    container.classList.add("container");

    startDate.innerText = `Start datum: ${course.startDate ?? "Oklart"}`;

    price.innerText = `Kostnad: ${course.price} Pengar`;

    a.innerText = "Till kursen";
    a.href = `/pages/course/course.html?courseNumber=${course.courseNumber}`;

    fieldset.appendChild(card);
    card.appendChild(legend);
    card.appendChild(image);
    card.appendChild(container);
    container.appendChild(startDate);
    container.appendChild(price);
    container.append(a);
  });
};

document.addEventListener("DOMContentLoaded", initApp);
