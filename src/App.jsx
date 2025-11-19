
import './App.css'

import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount } from './Store/Reducers/CounterSlice'



function App() {

 const count = useSelector((state) => state.counter.value)
 const dispatch = useDispatch()

  const dispatch1 = useDispatch()
  const {value : usersValue} = useSelector((state) => state.users)
  
    


  return ( 
  <div>
      <div className='bg-blue-600 h-[50px] flex justify-center items-center'>
        <h1>Counter :{count} </h1>
      </div>

      <div className='bg-blue-500 mt-5 flex gap-5 justify-center py-20'>
        <button onClick={() => dispatch(increment()) } className='btn border border-fuchsia-700'>Increment</button>
        <button onClick={() => dispatch(decrement()) } className='btn border border-fuchsia-700'>Decrement</button>
        <button onClick={() => dispatch(incrementByAmount(5)) } className='btn border border-fuchsia-700'>Increment by 5</button>
      </div>

      <ul>
            {
              usersValue.map(user => <li>{user.name}</li>)
            }
      </ul>
    
  </div>
  )
}

export default App
