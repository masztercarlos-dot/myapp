import { useState } from "react";
 
const Thirdcomponent =()=>{
    // declare state variables
    const[number, setNumber] =useState(45)
    // declare state variables 
    const[marks , setMarks] =useState(30)
    // create function to update number 
    const updatenumber =()=>{
        setNumber(number*5)
    }
    // function to update marks 
    const updatemarks =()=>{
        setMarks(50)
    
    }
    return(
        <div>
            <h1>Undersatnding React Hooks</h1>
            <h2>The current value is : {number}</h2>
            <button onClick={updatenumber}> update the number</button>
            <h2>The current marks is:{marks}</h2>
        <button onClick={updatemarks}> update the marks</button>
        </div>
    )
}
export default Thirdcomponent 