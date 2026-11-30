import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Signup(props) {
  const users = props.users;
  const setUsers = props.setUsers;
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleUserNameChange = (event) => {
    setUserName(event.target.value);
  };
  const handleUserPassword = (event) => {
    setPassword(event.target.value);
  };
  const handleClickSignup = () => {
    let updatedUser = {
      uName: userName,
      pword: password
    };
    setUsers((users)=>[...users,updatedUser])
    navigate("/")
  };
 useEffect(()=>{
      console.log(users)
    },[users])
  return (
    <>
      <div className="bg-black p-10">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <h1 className="text-3xl font-medium">Hey Hi</h1>
          <p>Sign up here :)</p>
          <div className="flex flex-col gap-2 my-2">
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="username"
              value={userName}
              onChange={handleUserNameChange}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="password"

            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="confirm password"
              value={password}
              onChange={handleUserPassword}
            />
            <button className="bg-[#FCA201] w-24 p-1 border rounded-md underline"
            onClick={handleClickSignup}
            >
              Sign up
            </button>
            <p>
              Already Have an account ? <Link to={"/"}>Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
export default Signup;
