import {useState,useEffect,useCallback} from 'react'
import {getExpenses} from '../api/expenses'
import {deleteExpense} from '../api/expenses'


export function useExpenses() {
    const[expenses,setExpenses] = useState([])
    const[loading,setLoading] = useState(true)
    const[error,setError] = useState('')

     useEffect(()=>{
            async function loadExpenses() {
                try{
                    const data = await getExpenses()
                    setExpenses(data)
                    
                }catch(e){
                    setError(e.message)
                }finally{
                    setLoading(false)
                }
                 
            }
    
            loadExpenses()
           
    
    
        },[])

        const  handleDelete = useCallback(async (id)=> {

        const ok = window.confirm("Delete this expense?")
        if (!ok) {
            return
        }
        try{
            await deleteExpense(id)
           setExpenses(prev=>prev.filter((item) => item.id !== id))
        }catch(e){
            setError(e.message)
        }
        
    },[])

    return(
        {expenses,loading,error,handleDelete}
    )
    
}

