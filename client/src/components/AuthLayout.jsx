import {Outlet} from "react-router-dom";


function AuthLayout() {
    return(
        <div className="flex min-h-screen flex-col bg-teal-100">
            <p
                className="border-b border-teal-200 bg-white/70 px-4 py-4 text-center text-xl font-bold tracking-tight text-teal-800 sm:px-8 sm:text-left sm:text-2xl"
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