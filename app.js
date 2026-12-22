const initApp = () => {
  if (localStorage.getItem("courses") === null)
    localStorage.setItem("courses", JSON.stringify(coursesData));

  if (localStorage.getItem("users") === null)
    localStorage.setItem("users", JSON.stringify(usersData));

  const courses = JSON.parse(localStorage.getItem("courses") ?? "[]");

  // const ul = document.querySelector("ul");
  const fieldset = document.querySelector(".popular-courses");

  courses.forEach((course) => {
    if (course.popular) {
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

      startDate.innerText = `Start datum: ${course.startDate}`;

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
    }
  });
};

document.addEventListener("DOMContentLoaded", initApp);
