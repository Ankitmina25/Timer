import { configureStore } from "@reduxjs/toolkit";
import reducer from "./slice";

const store= configureStore({
    reducer:{
        Timer: reducer
    }
})
export default store;