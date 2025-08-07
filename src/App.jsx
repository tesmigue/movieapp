import React from 'react'
import { useState } from 'react'
import './App.css'
import Search from './components/search'

function App() {

  const [searchTerm, setSearchTerm] = useState("")
  return (

    <main>
      <div className="pattern" />
      
      <div className="wrapper">
        <header>
          <img src ="./hero.png"/>
          <h1> find <span className="text-gradient ">movies</span> you´ll enjoy </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <h1 className="text-white">{searchTerm}</h1>
      </div>

    </main>
  )
}

export default App
