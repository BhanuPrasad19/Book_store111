import { useState,useEffect } from 'react'

const Counter = () => {
const [count, setCount] = useState(0)
useEffect(()=>{
    document.title = `Count: ${count}`
})
const onIncrement = () => {
    setCount (prevCount => prevCount +1)
}
const onDecrement = () => {
    setCount (prevCount=> (prevCount > 0 ? prevCount-1 : 0))
}

    return(
        <div>
            <p>Counter:{count}</p>
            <button typr="button" onClick={onIncrement}>Increase</button>
            <button type="button" onClick={onDecrement}>Decrease</button>
        </div>
    )
}

export default Counter