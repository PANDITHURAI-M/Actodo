import { use, useState } from "react";

function AddToDoForm(props) {
  const activityArray = props.activityArray;
  const setActivityArray = props.setActivityArray;
  const [input, setInput] = useState("");
  const handleChange = (event) => {
    setInput(event.target.value);
  };
  const handleAdd = () => {
    if (input.trim() === "") return;
    const item = {
      id: activityArray.length+1,
      activity: input,
    };
    setActivityArray([...activityArray, item]);
    setInput("");
  };
  return (
    <>
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-medium">Manage Activities</h1>
        <div>
          <input
            type="text"
            className="border border-black rounded bg-transparent p-1"
            placeholder="Next Activity?"
            value={input}
            onChange={handleChange}
          />
          <button
            className="bg-black text-white p-1 border border-black"
            onClick={handleAdd}
          >
            Add
          </button>
        </div>
      </div>
    </>
  );
}
export default AddToDoForm;
