type Props = {
    user : string
}

function UserInfo({user}:Props){
    return(
        <>
            <h1>Welcome user : {user}</h1>
        </>
    )
}
export default UserInfo