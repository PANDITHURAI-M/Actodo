import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login(props){

    const [userName,setUserName]=useState("");
    const [password,setPassword]=useState("");
    const [validUser,setValidUser]=useState(true);
    const users=props.users;
    // const setUsers=props.setUsers;
    const navigate = useNavigate();
    const handleUserNameChange=(event)=>{
        setUserName(event.target.value);
    }
    const handleUserPassword=(event)=>{
        setPassword(event.target.value);
    }
    const handleClickLogin =()=>{
      let userFound = false;
      users.forEach((item)=>{
        if(item.uName.toLowerCase() === userName.toLowerCase() && item.pword.toLowerCase() === password){
          console.log('Login succes')
          userFound = true;
          navigate("/landing",{
            state:item
          }) 
        }
      })
      if(!userFound){
        console.log("user not found");
        setValidUser(false);
      }
    }
    return( <div className="bg-black p-10">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
          <h1 className="text-3xl font-medium">Hey Hi</h1>
         { validUser ? <p>I help you manage your activities after you login</p> : <p className="text-red-600" >Please Signup First before you login</p>}
          <div className="flex flex-col gap-2 my-2">
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="username"
              onChange={handleUserNameChange}
              value={userName}
            />
            <input
              type="text"
              className="w-52 border-black p-1 bg-transparent border rounded-md"
              placeholder="password"
              onChange={handleUserPassword}
              value={password}
            />
            <button 
            className="bg-[#8272DA] w-24 p-1 border rounded-md underline"
            onClick={handleClickLogin}
            >
              Login in
            </button>
            <p>
              Don't Have an account ? <Link to={"/signup"}>Sign up</Link>
            </p>
          </div>
        </div>
      </div>)
}
export default Login;