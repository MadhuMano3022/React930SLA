import { createSlice } from "@reduxjs/toolkit";
import { AddCustomer } from "../AddCustomer";

const initialState = []
const CustomerSlice = createSlice({
    name:"customers",
    initialState,
    reducers:{
        addCustomer(state,action){
            state.push(action.payload)
        },
        removeCustomer(state,action){
          let deleteIndex =  action.payload
          return state.filter((val,index) => index !== deleteIndex)
        }
    }
})

export const {addCustomer,removeCustomer} = CustomerSlice.actions
export default CustomerSlice.reducer