import {useNavigate,Outlet,Navigate} from 'react-router-dom'
import {useAuth} from '../context/AuthContext'
import { Suspense } from 'react'


function AppLayout() {
    
    const navigate = useNavigate()
    const { currentUser,logout } = useAuth()

    if(!currentUser){
        return <Navigate to='/login' />
    }

    function handleLogout() {
        logout()
        navigate('/login')
    }
    return(
        <div className="flex min-h-screen flex-col bg-linear-to-br from-teal-100 via-emerald-50 to-cyan-100">
            <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-teal-200/60 bg-white/80 px-4 py-3 shadow-sm shadow-teal-900/5 backdrop-blur-md sm:gap-4 sm:px-8 sm:py-4">
                <p className="mr-auto shrink-0 bg-linear-to-r from-teal-800 to-emerald-600 bg-clip-text text-lg font-extrabold tracking-tight text-transparent sm:text-2xl">
                    Expense Tracker
                </p>
                <p className="min-w-0 truncate rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200 sm:text-sm">
                    {currentUser.name}
                </p>
                <button
                    onClick = {handleLogout}
                    type= 'button'
                    className="shrink-0 cursor-pointer rounded-full bg-linear-to-r from-teal-700 to-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-5 sm:text-sm"
                >
                    Logout
                </button>
               
            </header>

            <main className="flex flex-1 flex-col px-4 py-6 sm:px-8 sm:py-8">
                <Suspense fallback={<p>Loading...</p>}>
                <Outlet/>
                </Suspense>
                
            </main>
        </div>
    )
    
}

export default AppLayout