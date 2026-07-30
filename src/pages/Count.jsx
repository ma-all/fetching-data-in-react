import { useState, useEffect } from "react"

const Count = () => {
    
    const [count, setCount] = useState(0)

    const [toggle, setToggle] = useState(false)

    //takes 2 arguments: 1. call back function / 2. dependancy array
    useEffect(() => {
        
        const handleClick = () => {
            setCount(count + 1)
            console.log(count)
        }
        handleClick()
    }, [toggle])

    const triggerUseEffect = () => {
        // if(toggle){
        //     setToggle(false)
        // } else {
        //     setToggle(true)
        // }
        setToggle(!toggle)
    }
    
    return(
        <div>
            <p>{count}</p>
            {/* <button onClick={handleClick}> + 1</button> */}
            <button onClick={triggerUseEffect}>Trigger useEffect</button>
        </div>
    )
}
export default Count