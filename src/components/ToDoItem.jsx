import { useState } from "react";

function ToDoItem(props) {
  const activityArray = props.array;
  const setActivityArray = props.setArray;
  const item = props.item;
  const handleDelete = (deleteId) => {
    console.log(activityArray);
    const updatedArray = activityArray.filter((item) => {
      return item.id != deleteId;
    });
    setActivityArray(updatedArray);
  };
  const handleDone = (id) => {
    const updatedArray = activityArray.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item,
    );
    console.log("handle done");
    setActivityArray(updatedArray);
  };
  return (
    <div className="flex justify-between">
      <p style={{ textDecoration: item.done ? "line-through" : "" }}>
        {props.index + 1}.{props.item.activity}
      </p>
      <div className="flex justify-between gap-5">
        <button
          className="bg-green-400 p-2 border rounded"
          onClick={() => handleDone(props.del)}
        >
          Done
        </button>
        <button
          className="text-red-500"
          onClick={() => handleDelete(props.del)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
export default ToDoItem;
