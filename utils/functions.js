const createList = (text) => {
  const li = document.createElement("li");
  li.textContent = text;
  return li;
};

const createLink = (text, courseNumber) => {
  const link = document.createElement("a");
  link.textContent = text;
  link.href = `/pages/course/course.html?courseNumber=${courseNumber}`;
  return link;
};

const getCourse = (courses, courseNumber) => {
  const course = courses.find((course) => course.courseNumber === courseNumber);
  return course;
};

const displayCourse = (course) => {
  const ul = document.createElement("ul");
  Object.entries(course).forEach(([key, value]) => {
    const li = createList(`${key}: ${value}`);
    ul.appendChild(li);
  });
  return ul;
};

const displayCourses = (courses, isPopular) => {
  const ul = document.createElement("ul");

  courses.forEach((course) => {
    if (isPopular !== undefined && course.popular !== isPopular) return;
    const li = createList(course.title);
    const link = createLink("Länk till Kursen", course.courseNumber);
    li.appendChild(link);
    ul.appendChild(li);
  });
  return ul;
};
