import { createSlice } from "@reduxjs/toolkit";
const initialState= {
    time: 0,
    isRunning: false
}

const Timer= createSlice({
    name:'Timer',
    initialState,
    reducers:{
        start: (state)=>{
            state.isRunning=true;
        },
        stop:(state)=>{
            state.isRunning=false;
        },
        reset:(state)=>{
            state.time=0
        },
        tick:(state)=>{
            if(state.isRunning){
                state.time+=1;
            }
        }
    }
})

export const { start ,stop,reset,tick}= Timer.actions;
export default Timer.reducer;