function Header(props){
    return (<>
    <h1 className="text-3xl font-medium">Hello {props.user.uName}</h1>
    <p>I Help you manage your daily activities :) </p>
    </>
    )
}
export default Header;