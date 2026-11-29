import { useState } from "react";

function EpisodeItem({title, rating, duration}) {
const [votes, setVotes] = useState(0);

  const addVote = () => {
    setVotes((prev) => prev + 1);
  };

  return (
    <li className="episode">
      <span className="episodetitle">{title}</span>
      <span className="episodeinfo">
        <span className="episoderating">★ {rating}</span> · {duration} דק'
      </span>
      <button className="episodevote" onClick={addVote}>
        👍 {votes}
      </button>
    </li>
  );
}

export default EpisodeItem