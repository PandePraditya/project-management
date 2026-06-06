import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface initialStateTypes {
    isSidebarCollapsed: boolean;
    isDarkMode: boolean;
}

const initialState: initialStateTypes = {
    isSidebarCollapsed: false,
    isDarkMode: false,
};

// this is basically a global state
export const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    // when we want to update the state of the sidebar collapse, we can dispatch this action with the new value (true or false)
    setIsSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.isSidebarCollapsed = action.payload;
    },
    // when we want to update the state of the dark mode, we can dispatch this action with the new value (true or false)
    setIsDarkMode: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
    },
  },
});

// export the actions and the reducer
export const {setIsSidebarCollapsed, setIsDarkMode} = globalSlice.actions;
// export the reducer to be used in the store 
export default globalSlice.reducer;