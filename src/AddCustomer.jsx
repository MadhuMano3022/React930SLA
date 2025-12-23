import React, { useEffect, useRef, useState } from 'react'
import { ViewCustomer } from './ViewCustomer'
import { addCustomer as addCustomerAction } from './Slice/CustomerSlice'
import { useDispatch } from 'react-redux'

export const AddCustomer = () => {
    const [input,setInput] = useState("")
    const[customer,setCustomer] = useState([])
    const inputFocus = useRef(null)

    const dispatch = useDispatch()
    

    useEffect(() => {
        inputFocus.current.focus()
    })
    const addCustomer = () => {
        // console.log(input);
        if(input){
          dispatch(addCustomerAction(input))
        // setCustomer(pre => [...pre,input])
        // console.log(customer);
        setInput("")
        }
    }
  return (
    <div>
        <input type="text" value={input}  ref={inputFocus} onChange={e=> setInput(e.target.value)}/>
        <button onClick={addCustomer}>Add</button>
        {/* <ViewCustomer customer={customer}/> */}
    </div>
  )
}
