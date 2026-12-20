import {useNavigate,Outlet,Navigate,Link} from 'react-router-dom'

function AppLayout() {
    const currentdata = localStorage.getItem("currentUser")
    const currentUser = JSON.parse(currentdata)
    const navigate = useNavigate()

    if(!currentUser){
        return <Navigate to='/login' />
    }

    function handleLogout() {
        localStorage.removeItem('currentUser')
        navigate('/login')
    }
    return(
        <div className="flex min-h-screen flex-col bg-teal-100">
            <header className="flex items-center gap-2 bg-white px-4 py-3 shadow-md sm:gap-3 sm:px-8 sm:py-4">
                <p className="mr-auto shrink-0 text-base font-bold text-teal-800 sm:text-2xl">
                    Expense Tracker
                </p>
                <p className="min-w-0 truncate text-sm font-medium text-slate-700 sm:text-base">
                    {currentUser.name}
                </p>
                <button
                    onClick = {handleLogout}
                    type= 'button'
                    className="shrink-0 cursor-pointer rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-4"
                >
                    Logout
                </button>
                <Link
                    to="/addexpense"
                    className="shrink-0 whitespace-nowrap rounded-lg bg-teal-50 px-2.5 py-2 text-sm font-semibold text-teal-800 ring-1 ring-teal-700 hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-4"
                >
                    Add expense
                </Link>
            </header>

            <main className="flex flex-1 flex-col px-4 py-6 sm:px-8 sm:py-8">
                <Outlet/>
            </main>
        </div>
    )
    
}

export default AppLayout