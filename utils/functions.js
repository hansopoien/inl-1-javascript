const getFromStorage = (key) => {
  let items;
  if (!localStorage.getItem(key)) {
    items = [];
  } else {
    items = JSON.parse(localStorage.getItem(key));
  }
  return items;
};

const addToStorage = (item, key) => {
  const items = getFromStorage(key);
  items.push(item);
  localStorage.setItem(key, JSON.stringify(items));
};

const initializeLocalStorage = (coursesData, usersData) => {
  if (localStorage.getItem("courses") === null) {
    localStorage.setItem("courses", JSON.stringify(coursesData));
  }

  if (localStorage.getItem("users") === null) {
    localStorage.setItem("users", JSON.stringify(usersData));
  }
};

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
