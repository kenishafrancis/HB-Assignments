import React, { useState } from 'react';

function Calculator() {
  // State for the two input numbers and the final result
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  // Helper function to handle the math
  const handleCalculation = (operator) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    // Basic validation
    if (isNaN(n1) || isNaN(n2)) {
      setResult("Please enter valid numbers");
      return;
    }

    switch (operator) {
      case '+': setResult(n1 + n2); break;
      case '-': setResult(n1 - n2); break;
      case '*': setResult(n1 * n2); break;
      case '/': 
        setResult(n2 !== 0 ? n1 / n2 : "Cannot divide by zero"); 
        break;
      default: break;
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', width: '300px', margin: '20px auto', textAlign: 'center' }}>
      <h2>Calculator</h2>
      
      <input 
        type="number" 
        value={num1} 
        onChange={(e) => setNum1(e.target.value)} 
        placeholder="First Number"
      />
      <br /><br />
      
      <input 
        type="number" 
        value={num2} 
        onChange={(e) => setNum2(e.target.value)} 
        placeholder="Second Number"
      />
      <br /><br />

      <div className="buttons">
        <button onClick={() => handleCalculation('+')}>Add</button>
        <button onClick={() => handleCalculation('-')}>Sub</button>
        <button onClick={() => handleCalculation('*')}>Mul</button>
        <button onClick={() => handleCalculation('/')}>Div</button>
      </div>

      <div style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '1.2rem', color: '#2d5a27' }}>
        Result: {result}
      </div>
    </div>
  );
}

export default Calculator;