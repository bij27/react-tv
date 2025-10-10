import { tvShows } from "./shows/data";
import ShowSelection from "./shows/ShowSelection";
import ShowDetails from "./shows/ShowDetails";
import { useState } from "react";

export default function App() {
  const [selectedShow, setSelectedShow] = useState(null);
  return (
    <>
      <header>
        <h1>React TV</h1>
        <ShowSelection
          shows={tvShows}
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
