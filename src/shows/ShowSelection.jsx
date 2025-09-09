import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection({
  shows,
  selectedShow,
  setSelectedShow,
}) {
  const handleClick = (item) => {
    setSelectedShow(item);
  };
  return (
    <nav className="shows">
      {shows.map((show) => {
        const isSelected = show === selectedShow;
        return (
          <a
            onClick={() => handleClick(show)}
            key={show.name}
            className={`show ${isSelected ? " is-selected" : ""}`}
          >
            {show.name}
          </a>
        );
      })}
    </nav>
  );
}
