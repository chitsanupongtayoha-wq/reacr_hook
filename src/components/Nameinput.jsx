import { useState } from 'react';

function NameInput() {
  const [name, setName] = useState('');

  return (
    <div>
      <h2>Input Name</h2>
      <input 
        type="text" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
      <h3>Your Input : {name}</h3>
    </div>
  );
}

export default NameInput;