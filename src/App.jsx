
import React, { useState } from 'react';
import results from './data.json';
import './App.css';

import Result from './components/Result';
import Summary from './components/Summary';

function App() {
  // Store editable scores in state
  const [scores, setScores] = useState(results);

  // Calculate average whenever scores change
  const average = Math.round(
    scores.reduce((acc, result) => acc + result.score, 0) /
    scores.length
  );

  // Update a particular category's score
  function handleScoreChange(category, newScore) {
    setScores((previousScores) =>                          //Update the scores state using the previous state
      previousScores.map((result) =>                       // map() loops through every object in the scores array
        result.category === category                       // Check whether the current category matches
          ? { ...result, score: Number(newScore) }          
           // If matched:
        // 1. Copy all existing properties using spread operator
        // 2. Replace the old score with the new score
        // 3. Number() converts the input string into a number
          : result
      )
    );
  }

  // Reset scores to original values
  function handleReset() {
    setScores(results);
  }

  return (
    <main className="result-card">
      <Result average={average} />

      <Summary
        results={scores}
        onScoreChange={handleScoreChange}
        onReset={handleReset}
      />
    </main>
  );
}

export default App;
