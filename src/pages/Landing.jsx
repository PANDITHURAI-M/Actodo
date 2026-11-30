import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer";
function LandingPage() {
  const location = useLocation();
  // console.log(location);
  const user = location.state;
  return (
    <div className="bg-black p-16 ">
      <div className="bg-[#EFEFEF] p-10 border rounded-md ">
        {/* Header */}
        <Header user={user}/>
        {/* Card */}
        <div className="flex justify-between gap-5 my-5 flex-wrap">
          <Card bgColor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
          <Card bgColor={"#FD6663"} title={"December"} subtitle={"14:23:08"} />
          <Card
            bgColor={"#FCA201"}
            title={"Built Using"}
            subtitle={"Reactx "}
          />
        </div>
        {/* TodoContainer */}
        <TodoContainer />
      </div>
    </div>
  );
}
export default LandingPage;
