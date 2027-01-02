function ErrorPage() {

    return(
        <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-linear-to-br from-teal-100 via-emerald-50 to-cyan-100 px-4 py-10 text-center">
            <h1 className="bg-linear-to-r from-teal-900 to-emerald-600 bg-clip-text pb-1 text-3xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                Something went wrong
            </h1>

            <a
                href="/"
                className="rounded-full bg-linear-to-r from-teal-700 to-emerald-600 px-6 py-3 text-base font-semibold text-white capitalize shadow-lg shadow-teal-700/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-teal-700/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
                return to home
            </a>
        </div>
    )
    
}
export default ErrorPage