import React from 'react';
import { useState } from "react";
import "./counter.css";

const Counter = () => {
     const [countValue, setCountValue] = useState(0);
     

  return (
    <div>
    <h2>Counter</h2>
    <h1>{countValue}</h1>
    
    <div className="btn-group">
          <button onClick={() => setCountValue(countValue + 1)}>Increment</button>
          <button onClick={() => setCountValue(countValue - 1)}>Decrement</button>
        
      
    </div>
  
  </div>
  );
}

export default Counter;