import React from 'react'

const Search = ({searchTerm,setSearchTerm}) => {
  return (
      <div className="search ">
          <div>
              <img src="search.svg" alt="search" />
          </div>

          <input
              type="text"
              placeholder="busca tu pelicula"
              value={searchTerm}
              onChange={(e)=>setSearchTerm(e.target.value)} //e siendo event
          
          />
    </div>
  )
}

export default Search
