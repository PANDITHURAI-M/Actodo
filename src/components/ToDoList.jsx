import ToDoItem from "./ToDoItem";

function ToDoList(props) {
  const activityArray = props.activityArray;
  const setActivityArray = props.setActivityArray;
  return (
    <>
      <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
        <h1 className="text-2xl font-medium">Your Activity</h1>
        {
          activityArray.length === 0 ? <p>You haven't added anything</p>:""
        }
        {activityArray.map((item,index) => {
           return(<ToDoItem del={item.id} item={item} index={index} array={activityArray} setArray={setActivityArray}/>)
        })}{" "}
      </div>
    </>
  );
}
export default ToDoList;
