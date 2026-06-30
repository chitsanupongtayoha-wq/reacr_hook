import { useState } from 'react';

const App = () => {
  // ประกาศ State สำหรับเก็บตัวเลขเริ่มต้นที่ 0
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h1>ระบบนับเลข (Counter)</h1>
      <h2 className="counter-number">{count}</h2>
      
      <div className="button-group">
        {/* ปุ่มลดลงทีละ 1 */}
        <button 
          className="btn btn-decrease" 
          onClick={() => setCount(count - 1)}
        >
          ลดลง (-1)
        </button>

        {/* ปุ่มเพิ่มขึ้นทีละ 1 */}
        <button 
          className="btn btn-increase" 
          onClick={() => setCount(count + 1)}
        >
          เพิ่มขึ้น (+1)
        </button>
      </div>
    </div>
  );
};

export default App;