import { use, useState } from "react";
 
const Thirdcomponent =()=>{
    // declare state variables
    const[number, setNumber] =useState(45)
    // declare state variables 
    const[marks , setMarks] =useState(30)

    const [school, setSchool] = useState("Modcom")
    
    const [name,setName]=useState("sherriff")

    const [city,setCity] =useState("Kigali")

    const[date ,setDate] =useState("2020-10-10")

    const[age ,setAge] =useState(10) 

    // create function to update number 
    const updatenumber =()=>{
        setNumber(number*5)
    }
    // function to update marks 
    const updatemarks =()=>{
        setMarks(50)
    

    
    }
    // function to update school
    const updateSchool =()=>{
        setSchool("Nairobi University")
    }
    // function to update name 
    const updateName =()=>{
        setName("Carl")
    }
    // function to update the city 
    const updateCity =()=>{
        setCity("Nairobi")
    }
    // function to update the date 
    const updateDate =()=>{
        setDate("2026-5-3")
    }
    // functio to update the age 
    const updateAge =()=>{
        setAge(20)
    }
    return(
        <div>
            <h1>Undersatnding React Hooks</h1>
            <h2>The current value is : {number}</h2>
            <button onClick={updatenumber}> update the number</button>
            <h2>The current marks is:{marks}</h2>
            <button onClick={updatemarks}> update the marks</button>
            <h2>The current school is:{school}</h2>
            <button onClick={updateSchool}> update the school</button>
            <h2>The current name is {name}</h2>
            <button onClick={updateName}> update the name</button>
            <h2>The current city is {city}</h2>
            <button onClick={updateCity}> update the city</button>
            <h2>the current date is {date}</h2>
            <button onClick={updateDate} >update date</button>
            <h2>the current age is {age}</h2>
            <button onClick={updateAge}>update the age</button>
        </div> 
            ) 
}

export default Thirdcomponent 