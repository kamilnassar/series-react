#bug: 1

useState is not imported to EpisodeItem
elementes given to the function should be in an array added to EpisodeItem:
"function EpisodeItem({title, rating, duration}) {"

#bug: 2
added missing key={episode.id} to SeasonList.jsx

#bug: 3
count fixed
{
const [votes, setVotes] = useState(0);

const addVote = () => {
setVotes((prev) => prev + 1);
};
}

#bug: 4
added >0 to "{seasons.length>0 &&" for SeasonLists

##!!! sorry I did parts A, B but I forgot to do commits for them :( !!!##
