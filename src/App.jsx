import { useState } from "react";
import { tvShows } from "./shows/data";
import ShowSelection from "./shows/ShowSelection";
import ShowDetails from "./shows/ShowDetails";

import "./index.css";
import "./episodes/episodes.css";
import "./shows/shows.css";

/**
 * React TV is an web streaming platform that allows users to browse
 * through the episodes of a variety of different shows.
 */
export default function App() {
  const [Shows, setShows] = useState(tvShows);
  const [selectedShow, setSelectedShow] = useState(null);
  console.log(selectedShow);

  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection
          shows={Shows}
          selectedShow={selectedShow}
          setSelectedShow={setSelectedShow}
        />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
