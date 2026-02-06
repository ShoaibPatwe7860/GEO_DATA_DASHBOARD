
import { useState } from "react";
import DataTable from "./components/DataTable/DataTable.jsx";
import MapView from "./components/MapView/MapView.jsx";
import { useProjects } from "./hooks/useProject.js";

function App() {
  const { projects, loading } = useProjects();
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading projects...</p>
      </div>
    );
  }

  console.log("Projects in App:", projects);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {/* Header */}
      <header className="mb-4 flex justify-center">
        <h1 className="text-3xl font-bold text-blue-600">
          Geo Data Dashboard
        </h1>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[calc(100vh-120px)]">
        <section className="bg-white rounded-lg shadow p-4 flex flex-col">
          <h2 className="text-lg font-semibold mb-2">Projects</h2>
          <div className="flex-1 overflow-auto">
            <DataTable
              projects={projects}
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
            />
          </div>
        </section>

    
        <section className="bg-white rounded-lg shadow p-4 flex flex-col">
          <h2 className="text-lg font-semibold mb-2">Map View</h2>
          <div className="flex-1">
            <MapView
              projects={projects}
              selectedProjectId={selectedProjectId}
              onSelectProject={setSelectedProjectId}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
