const courses = coursesData;

const createLi = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
};

const displayCourses = (isPopular) => {
  const ul = document.createElement("ul");

  courses.map((course) => {
    if (isPopular !== undefined && course.popular !== isPopular) return;
    const li = createLi(course.title);
    ul.appendChild(li);
  });
  return ul;
};
