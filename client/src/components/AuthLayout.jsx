import {Outlet} from "react-router-dom";


function AuthLayout() {
    return(
        <div className="flex min-h-screen flex-col bg-linear-to-br from-teal-100 via-emerald-50 to-cyan-100">
            <p
                className="sticky top-0 z-10 border-b border-teal-200/60 bg-white/80 px-4 py-4 text-center text-xl font-extrabold tracking-tight text-teal-800 shadow-sm shadow-teal-900/5 backdrop-blur-md sm:px-8 sm:text-left sm:text-2xl"
            >
                Expense Tracker
            </p>
            <div className="flex flex-1 flex-col">
                <Outlet/>
            </div>
        </div>
    )

}

export default AuthLayout