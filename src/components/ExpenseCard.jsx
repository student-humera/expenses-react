import React, { useState, useEffect } from 'react'

function ExpenseCard() {

    const [expName, setExpName] = useState("") 
    const [expAmount, setExpAmount] = useState("")
     const [expenseCard, setExpenseCard] = useState(() =>{
        const saved = localStorage.getItem('newExpense') 
        if(saved) {
            return JSON.parse(saved)
        }
         console.log("runs on first render")
        return []
    })

    // useEffect(() => {
    //     const saved = localStorage.getItem('newExpense') || []
    //     if(saved) {
    //         setExpenseCard(JSON.parse(saved))
    //     }5
    //     console.log("runs on first render")
    // }, [])

    useEffect(() => {
        localStorage.setItem('newExpense', JSON.stringify(expenseCard))
        console.log("runs on first and every render")
    }, [expenseCard])

    const addExp = () => {
        if(!expName || !expAmount) return;
        const newExpense= {
            id: Date.now(),
            name: expName,
            amount: Number(expAmount)
        }
         setExpenseCard([...expenseCard, newExpense])
         setExpName("")
         setExpAmount("")
    }

    const deleteBtn = (id) => {
        setExpenseCard(expenseCard.filter(e => e.id!==id))
    }

    const total = expenseCard.reduce((total,e) => total+e.amount, 0)

  return (
    <div className='flex justify-center items-center w-full gap-4 p-7 min-h-screen bg-black'>
        <div className='flex flex-col gap-4 bg-zinc-900 border border-gray-600 rounded-2xl p-6'>
        <h1 className="text-center text-pink-600 border border-gray-500 rounded-lg p-6 font-bold">Expense Tracker</h1>
        <div className='flex gap-4 '>
        <input className='font-semibold text-white border hover:border-red-400'
            type='text'
            placeholder='Enter Expense..'
            value={expName}
            onChange={(e) => setExpName(e.target.value)}></input>
            <input className='text-white border hover:border-red-400'
            type='number'
            placeholder='Enter Amount..'
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}></input>
            <button type='submit'
            onClick={addExp}
            className='text-white border px-1.5 py-0.5 hover:border-red-800 hover:bg-red-300'
            >Add Expense</button>
            </div>

                <ul className='hover:border-red-800 hover:white-gray-800 border-t-gray-700 gap-3 px-2 text-white mt-4'>
                    {expenseCard.map((exp) => (
                        <li key={exp.id}
                        className='flex justify-between items-center border border-gray-700 rounded-lg px-3 py-2 mb-2'>
                        <span>{exp.name}</span>
                        <div className='gap-4 flex items-center'>
                            <span className='font-bold'>${exp.amount}</span>
                            <button type='button'
                             className='bg-red-900 border-2 hover:text-red-200 border-black px-6 py-1 font-bold rounded-b-md max-w-xl'
                            onClick={() => deleteBtn(exp.id)}>Remove</button>
                        </div>
                        </li>
                    ))}
                </ul>

                <div className='flex justify-between font-bold border-t border-dashed border-gray-600 pt-4 mt-4 text-white'>
                    <span>Total: </span>
                    <span className='bg-red-950 border-red hover:text-red-600 text-red-300 px-4 py-1 rounded-b-xl'>
                        ${total}
                    </span>
                </div>
        </div>
    </div>
  )
}

export default ExpenseCard;