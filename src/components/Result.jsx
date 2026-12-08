
import React from 'react';
import '../App.css';

function Result(props) {
  return (
    <section className="result-panel">
      <h1>Your Result</h1>
      <p>You scored {props.average} out of 100.</p>
      <h2>Great job!</h2>
    </section>
  );
}

export default Result;
