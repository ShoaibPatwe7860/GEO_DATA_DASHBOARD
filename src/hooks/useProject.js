import { useEffect, useState } from "react";
import { fetchProjects } from "../services/projectService";

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      const data = await fetchProjects();
      console.log("Fetched projects:", data); 
      setProjects(data);
      setLoading(false);
    };

    loadProjects();
  }, []);

  return { projects, loading };
};
