import React, {useState} from 'react'
import { series } from '../data/series';
import SeasonList from './SeasonList';



function SeriesCard({title, genre, startYear, creator, ended, nextYear, seasons,}) {
    const [isSaved, setIsSaved] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const toggleSave = () => {
    setIsSaved(prev => !prev);
  };
  const toggleList = () => {
    setIsOpen(prev => !prev);
  };
  return (
    <article className="series-card">
  <div className="series-card__top">
    
    <h2 className="series-card__title">{title}</h2>
    <span className={ended===true?"badge badge--ended":"badge badge--running"}>{ended===true?"הסתיימה":"משודרת"}</span>
  </div>
  {nextYear!== undefined? <p className="series-card__next">עונה חדשה ב-{nextYear}</p>:""}
  <p className="series-card__meta">{genre} · {startYear} · {creator}</p>
  <p className="series-card__meta">{seasons.length>0?`${seasons.length} עונות`:"עוד אין עונות"}</p>

  <div className="series-card__actions">
        <button className="btn" onClick={toggleSave}>
          {isSaved ? "★ שמורה" : "☆ לשמור"}
        </button>
        <button className="btn" onClick={toggleList}>
          {isOpen ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>
      
      {isOpen && <SeasonList 
      seasons={seasons} />}
</article>
  )
}

export default SeriesCard;

