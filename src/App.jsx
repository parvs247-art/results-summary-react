import React from 'react'
import results from './data.json'
import './App.css'
import Result from './components/Result';
import Summary from './components/Summary';

function App() {

  const average = Math.round(results.reduce((acc, result) => acc + result.score, 0) / results.length);

  return (

   <main className="result-card">
    <Result average={average} />
    <Summary results={results} />
   </main>
  )
}

export default App
