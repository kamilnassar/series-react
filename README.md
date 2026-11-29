#bug: 1

useState is not imported {
const [votes, setVotes] = useState(0);

const addVote = () => {
setVotes((prev) => prev + 1);
};
} to EpisodeItem
elementes given to the function should be in an array added to EpisodeItem:
"function EpisodeItem({title, rating, duration}) {"
