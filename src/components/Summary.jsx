
import React from 'react';
import '../App.css';


function Summary(props) {
    return (
        <section className="summary-panel">
      <h2>Summary</h2>
      <ul>
        {props.results.map((result) => (
          <li key={result.category}>
            {result.category}: {result.score}
          </li>
        ))}
      </ul>
      <button>Continue</button>
    </section>
    );
}

export default Summary;