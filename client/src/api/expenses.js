export function addExpense(data) {
    
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        const currentdata = localStorage.getItem("currentUser")
        const currentUser = JSON.parse(currentdata)
        const saved = localStorage.getItem("expenses")
        const save = saved?JSON.parse(saved):[]
        const expense = {
            id:crypto.randomUUID(),
            userId:currentUser.id,
            title:data.title,
            amount:Number(data.amount),
            date:data.date,
            note:data.note,
            category:data.category
        } 
        save.push(expense)

        localStorage.setItem('expenses',JSON.stringify(save))
        resolve(expense)


        },1000)
    })
    
}

export function getExpenses() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const saved = localStorage.getItem('expenses')
            const all = saved ? JSON.parse(saved) : []
            const currentUser = JSON.parse(localStorage.getItem('currentUser'))

            const mine = all.filter((item) => item.userId === currentUser.id)
            mine.sort((a, b) => b.date.localeCompare(a.date))

            resolve(mine)
        }, 1000)
    })
}

export function deleteExpense(id) {
    return new Promise((resolve, reject) =>{
        setTimeout(()=>{
        const saved = localStorage.getItem('expenses')
        const all = saved ? JSON.parse(saved) : []
        if(!all.some((item)=>item.id===id)){
            reject(new Error("Expense not found"))
                return
        }
        const newlist = all.filter((item)=>item.id!==id)
        localStorage.setItem('expenses', JSON.stringify(newlist))
        resolve(id)


    },1000)
    })

}

export function getExpenseById(id) {
    return new Promise((resolve, reject) =>{
        setTimeout(()=>{
        const saved = localStorage.getItem('expenses')
        const all = saved ? JSON.parse(saved) : []

        const expense = all.find(item=>item.id===id)
        if(!expense){
            reject(new Error("Expense not found"))

            return
        }

        resolve(expense)
        },1000)
    })
    
}

export function updateExpense(id, data) {
    return new Promise((resolve, reject) =>{
        setTimeout(()=>{
        const saved = localStorage.getItem('expenses')
        const all = saved ? JSON.parse(saved) : [] 
         if(!all.some((item)=>item.id===id)){
            reject(new Error("Expense not found"))
                return
        } 
        const newList = all.map((item)=>{
            if(item.id===id){
                return{
                    id:item.id,
                    userId:item.userId,
                    title:data.title,
                    amount:Number(data.amount),
                    date:data.date,
                    note:data.note,
                    category:data.category

                }

            }
            return item
        })

         localStorage.setItem('expenses',JSON.stringify(newList))


        resolve(newList.find(item=>item.id===id))
        
        },1000)
    })
}