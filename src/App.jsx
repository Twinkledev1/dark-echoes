import { useState } from "react";
import { episodeList } from "./data"; 
import "./index.css";

export default function App() {
  // State for episodes list
  const [episodes] = useState(episodeList);
  // State for the currently selected episode
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  // Function to handle selecting an episode
  function handleSelect(episode) {
    setSelectedEpisode(episode);
  }

  return (
    <div className="container">
      {/* Sidebar with episodes list */}
      <aside className="sidebar">
        <h2>Dark Echoes</h2>
        <h3>Episodes</h3>
        <ul>
          {episodes.map((ep) => (
            <li
              key={ep.id}
              className={selectedEpisode?.id === ep.id ? "active" : ""}
              onClick={() => handleSelect(ep)}
            >
              {ep.title}
            </li>
          ))}
        </ul>
      </aside>

      {/* Episode details */}
      <main className="details">
        {!selectedEpisode ? (
          <p>Please select an episode to see the details.</p>
        ) : (
          <>
            <h2>Episode {selectedEpisode.id}</h2>
            <h3>{selectedEpisode.title}</h3>
            <p>{selectedEpisode.description}</p>
            <button>Watch now</button>
          </>
        )}
      </main>
    </div>
  );
}
