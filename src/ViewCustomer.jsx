import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeCustomer } from './Slice/CustomerSlice'

export const ViewCustomer = (props) => {
    // const {customer} = props
    const customer = useSelector(state => state.customer)

    let dispatch = useDispatch()

    const deleteCustomer = (index) => {
      dispatch(removeCustomer(index))
    }

  return (
    <div>
        <ul style={{listStyle:"none"}} className='view'>
            {customer.map((customer,index) => <li>{customer} <button onClick={() => deleteCustomer(index)}>Delete</button></li>)}
        </ul>
    </div>
  )
}
