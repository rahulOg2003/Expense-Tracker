import {Navigate} from 'react-router-dom'

function Home() {
    const currentdata = localStorage.getItem("currentUser")
    const currentUser = JSON.parse(currentdata)
    if(!currentUser){
        return <Navigate to='/login' />
    }
    return(
        <div>
            <p>Welcome,{currentUser.name} </p>
        </div>
    )
    
}

export default Home