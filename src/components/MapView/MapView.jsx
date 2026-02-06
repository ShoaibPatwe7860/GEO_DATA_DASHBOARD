import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


// Icons
const selectedIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32],
});

const defaultIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
  iconSize: [32, 32],
});

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Move map to selected project with 20% zoom increase

function MapUpdater({ selectedProject }) {
  const map = useMap();

  if (selectedProject) {
    const currentZoom = map.getZoom();
    const zoomIncrease = currentZoom * 0.5; // 50% zoom in
    const newZoom = Math.min(currentZoom + zoomIncrease, map.getMaxZoom());

    map.setView([selectedProject.latitude, selectedProject.longitude], newZoom, {
      animate: true,
    });
  }

  return null;
}

function MapView({ projects, selectedProjectId, onSelectProject }) {
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <MapContainer
      center={[20.5937, 78.9629]} 
      zoom={5}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />


      <MapUpdater selectedProject={selectedProject} />

      {projects.map((project) => (
        <Marker
          key={project.id}
          position={[project.latitude, project.longitude]}
          icon={selectedProjectId === project.id ? selectedIcon : defaultIcon}
          eventHandlers={{
            click: () => onSelectProject(project.id),
          }}
        >
          <Popup
            eventHandlers={{
              remove: () => onSelectProject(null), 
            }}
          >
            <strong>{project.projectName}</strong>
            <br />
            Status: {project.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;
