import AddToDoForm from "./AddToDoForm";
import ToDoList from "./ToDoList";
import { useState } from "react";
function TodoContainer() {
  const [activityArray, setActivityArray] = useState([
    {
      id: 1,
      activity: "You go for a walk",
      done: false,
    },
    {
      id: 2,
      activity: "Have A tea",
      done: false,
    },
    {
      id: 3,
      activity: "go to picnic",
      done: false,
    },
  ]);
  return (
    <div>
      <div className="flex gap-5 flex-wrap">
        <AddToDoForm
          activityArray={activityArray}
          setActivityArray={setActivityArray}
        />
        <ToDoList
          activityArray={activityArray}
          setActivityArray={setActivityArray}
        />
      </div>
    </div>
  );
}
export default TodoContainer;
