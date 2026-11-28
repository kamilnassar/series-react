import React from 'react'
import SeriesCard from './SeriesCard'
import { platform, series } from '../data/series'

function SeriesList({list}) {
  return (
    <section className="series-list">
        {series.map((item) => (
        <SeriesCard
            key={item.id}
            title={item.title}
            genre={item.genre}
            startYear={item.startYear}
            creator={item.creator.name}
            ended={item.ended}
            nextYear={item.nextYear}
            seasons={item.seasons}
        />
        ))}
        
        
    </section>
  )
}

export default SeriesList