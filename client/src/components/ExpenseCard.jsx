import { Link } from 'react-router-dom'
import {memo} from 'react'
function ExpenseCard({id,title,amount,category,date,note,onDel}) {
    console.log("card", title)
    return(
        <div
                        
                        className="grid grid-cols-[1fr_auto] content-start items-center gap-x-3 gap-y-3 rounded-2xl border-l-4 border-teal-600 bg-white p-4 shadow-md ring-1 ring-teal-900/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-5"
                    >
                        <p className="min-w-0 truncate text-base font-bold text-slate-900 sm:text-lg">
                            {title}
                        </p>

                        <p className="text-right text-lg font-extrabold text-teal-700 tabular-nums sm:text-xl">
                            ₹{amount}
                        </p>

                        <p className="justify-self-start rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold tracking-wide text-teal-800 uppercase">
                            {category}
                        </p>

                        <p className="text-right text-xs font-medium text-slate-500 sm:text-sm">
                            {date}
                        </p>

                        {note && (
                            <p className="col-span-2 rounded-lg bg-slate-50 px-3 py-2 text-sm break-words text-slate-600 italic">
                                {note}
                            </p>
                        )}

                        <Link
                            to={`/edit/${id}`}
                            aria-label={`Edit ${title}`}
                            className="justify-self-end rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 active:scale-95"
                        >
                            Edit
                        </Link>

                        <button
                            type="button"
                            aria-label={`Delete ${title}`}
                            onClick={()=>{onDel(id)}}
                            className="justify-self-end rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-600 transition hover:border-red-500 hover:bg-red-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 active:scale-95"
                        >
                            Delete
                        </button>
                    </div>
    )
    
}

export default memo (ExpenseCard)