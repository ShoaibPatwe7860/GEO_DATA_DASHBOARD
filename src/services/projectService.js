export const fetchProjects = async () => {
  const response = await fetch("/data/projects.json");
  return response.json();
};
