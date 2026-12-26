import { useState } from 'react';

function Student() {
  const [sno, setSno] = useState(101);
  const [sname, setSname] = useState('Durgesh');
  const [sdept, setSdept] = useState('CSE');

  function get() {
    setSno(102);
    setSname('Harika');
  }

  return (
    <div>
      {sno} {sname}
      <button onClick={get}>Submit</button>
      <button
        onClick={() => {
          setSno(103);
          setSname('Ramya');
        }}
      >
        Submit
      </button>
      <input
        type="text"
        value={sdept}
        onChange={(event) => setSdept(event.target.value)}
      />
    </div>
  );
}

export default Student;
