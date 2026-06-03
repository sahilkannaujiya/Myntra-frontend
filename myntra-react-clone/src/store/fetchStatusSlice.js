import { createSlice } from "@reduxjs/toolkit"

const fetchStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    fetchDone: false,
    currentFetch: false,
  },
  reducers: {
    markFetchDone: (state) => {
       state.fetchDone = true;
    },
    markFetchStarted: (state) => {
       state.currentFetch = true;
    },
    markFetchFinished: (state) => {
       state.currentFetch = false;
    }
  }
});

export const fetchStatusActions = fetchStatusSlice.actions;
export default fetchStatusSlice;