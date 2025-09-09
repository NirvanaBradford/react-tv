import "./shows.css";
import { useState } from "react";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  const [selectedShow, setSelectedShow] = useState(null);

  if (!show) {
    return (
      <section>
        <h2>Select a show to browse its episode</h2>
        <p></p>
      </section>
    );
  }

  return (
    <section className="show-details">
      <div>
        <h2>{show.name}</h2>
        <EpisodeList
          name={show.title}
          episodes={show.episodes}
          selectedEpisode={selectedShow}
          setSelectedEpisode={setSelectedShow}
        />
      </div>
      <div>
        <EpisodeDetails episode={selectedShow} />
      </div>
    </section>
  );
}
