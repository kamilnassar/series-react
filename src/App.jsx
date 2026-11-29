import { useState } from 'react';
import SeriesList from './components/SeriesList'
import { series } from './data/series';
import SeriesCard from './components/SeriesCard';

function App() {
  //const [avalable,IsAvalable] = useState(false);
  const [avalable, setAvalable] = useState(false);  
  const [sorted, setSorted] = useState(false);  
  
  let DisplayArr = [...series]
  
  if (avalable === true)
    filtered();

  function filtered(){
    DisplayArr = DisplayArr.filter(s => s.ended === false)
    }

  function IsAvalableFunc(){
    setAvalable(!avalable)
  }
  /*---------*/
  
  if (sorted === true)
    isSOrted();

  function isSOrted(){
    DisplayArr = DisplayArr.sort((a, b) => a.startYear - b.startYear)
    }

  function sortByYear(){
    setSorted(!sorted)
  }
  return(
      <main className="page">
        <h2 className="page__title">הסדרות (5)</h2>
        <div className="toolbar">
          <button className="btn" onClick={IsAvalableFunc}>רק סדרות משודרות</button>
          <button className="btn" onClick={sortByYear}>מיון לפי שנה</button>
        </div>
        <SeriesList list={DisplayArr}/>
      </main>
)}

export default App;