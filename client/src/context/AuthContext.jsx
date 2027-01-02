import{createContext,useState,useContext} from 'react'

export const AuthContext = createContext(null)

function AuthProvider({children}) { 
    
    const[currentUser,setCurrentUser] = useState(()=>{
        const currentdata = localStorage.getItem("currentUser")
        return JSON.parse(currentdata)
    })

    function login(user) {
        localStorage.setItem("currentUser",JSON.stringify(user))
        setCurrentUser(user)

        
    }

    function logout() {
         localStorage.removeItem('currentUser')
         setCurrentUser(null)

        
    }

    return(
        <AuthContext.Provider value = {{currentUser,login,logout}}>
            {children}
        </AuthContext.Provider>
    )
    
}
export default AuthProvider

export function useAuth() {

    return useContext(AuthContext)
    
}

