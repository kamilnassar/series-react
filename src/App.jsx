import { useState } from 'react';
import SeriesList from './components/SeriesList'
import { series } from './data/series';
import SeriesCard from './components/SeriesCard';

function App() {
  let arr = [...series]
  const [avalable,IsAvalable] = useState(false);

  if(avalable === true)
    filtered();

  function filtered(){
    arr = arr.filter(s => s.ended === false)
  }

  function IsAvalableFunc(){
    IsAvalable(!avalable)
  }
  return(
      <main className="page">
        <h2 className="page__title">הסדרות (5)</h2>
        <SeriesList list={arr}/>
        <div className="toolbar">
          <button className="btn" onClick={IsAvalableFunc}>רק סדרות משודרות</button>
          <button className="btn">מיון לפי שנה</button>
        </div>  
      </main>
)}

export default App;