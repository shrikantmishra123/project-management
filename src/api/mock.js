import axios from "axios";
import MockAdapter from "axios-mock-adapter";

const mock = new MockAdapter(axios, { delayResponse: 500 });

// Sample data
let projects = [
  {
    id: 1,
    name: "Project Alpha",
    description: "Description for Project Alpha",
  },
  { id: 2, name: "Project Beta", description: "Description for Project Beta" },
];
mock.onGet("/api/projects").reply(200, projects);

mock.onPost("/api/projects").reply((config) => {
  const newProject = JSON.parse(config.data);
  newProject.id = projects.length + 1;
  projects.push(newProject);
  return [201, newProject];
});

mock.onPut(/\/api\/projects\/\d+/).reply((config) => {
  const id = parseInt(config.url.split("/").pop());
  const updatedProject = JSON.parse(config.data);
  projects = projects.map((project) =>
    project.id === id ? { ...project, ...updatedProject } : project
  );
  return [200, updatedProject];
});
mock.onDelete(/\/api\/projects\/\d+/).reply((config) => {
  const id = parseInt(config.url.split("/").pop());
  projects = projects.filter((project) => project.id !== id);
  return [204];
});
let users = [{ id: 1, name: "admin", password: "admin123", role: "admin" }];
mock.onPost("/api/login").reply((config) => {
  const { name, password } = JSON.parse(config.data);
  const user = users.find((u) => u.name === name && u.password === password);
  if (user) return [200, { id: user.id, name: user.name, role: user.role }];
  else return [401, { message: "Invalid credentials" }];
});
mock.onPost("/api/register").reply((config) => {
  const newUser = JSON.parse(config.data);
  newUser.id = users.length + 1;
  newUser.role = "user";
  users.push(newUser);
  return [201, { id: newUser.id, name: newUser.name, role: newUser.role }];
});

export default mock;
