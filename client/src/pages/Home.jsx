function Home() {
    const currentdata = localStorage.getItem("currentUser")
    const currentUser = JSON.parse(currentdata)
   
    return(
        <div>
            <p>Welcome,{currentUser.name} </p>
        </div>
    )
    
}

export default Home