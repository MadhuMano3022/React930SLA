import { configureStore } from "@reduxjs/toolkit";
import CustomerSliceReducer from "./Slice/CustomerSlice"

export const Store = configureStore({
    devTools:true,
    reducer : {
        customer : CustomerSliceReducer
    }
})