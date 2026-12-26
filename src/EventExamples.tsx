import { useState } from "react";

function EventExamples() {
  const [bno, setBno] = useState<number>(0);
  const [bname, setBname] = useState<string>("");
  const [result, setResult] = useState<boolean>(false);

  return (
    <div>
      <div>
        Enter Book Number:
        <input
          type="number"
          value={bno}
          onChange={(e) =>
            setBno(e.target.value === "" ? 0 : parseInt(e.target.value, 10))
          }
        />
      </div>

      <div>
        Enter Book Name:
        <input
          type="text"
          value={bname}
          onChange={(e) => setBname(e.target.value)}
        />
      </div>

      <div>
        <button type="button" onClick={() => setResult(true)}>
          Submit
        </button>
      </div>

      <div>
        {result && (
          <b>
            The Book Number is: {bno} and Book Name is: {bname}
          </b>
        )}
      </div>
    </div>
  );
}

export default EventExamples;


