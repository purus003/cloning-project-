import { configureStore } from "@reduxjs/toolkit";
import LoginSlice from '../features/login'
const store = configureStore({
    reducer:{
        log:LoginSlice
    }
})
export default store;