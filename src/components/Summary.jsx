
import React from 'react';
import '../App.css';


function Summary(props) {
    return (
        <section className="summary-panel">
      <h2>Summary</h2>
      <ul>
        {props.results.map((result) => (
          <li key={result.category}>
            <label>
            {result.category}: {result.score}
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={result.score}
              onChange={(e) => props.onScoreChange(result.category, e.target.value)}
            />  
          </li>
        ))}
      </ul>
      <button onClick={props.onReset}>Reset</button>
    </section>
    );
}

export default Summary;