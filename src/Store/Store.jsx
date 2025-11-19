import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Reducers/CounterSlice'
import userReducer from './Reducers/UsersSlice'


export const store = configureStore({
  reducer: {
    counter : counterReducer,
    users : userReducer
  },
})