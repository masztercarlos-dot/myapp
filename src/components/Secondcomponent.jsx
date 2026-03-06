const Secondcomponent=()=>{
    // here is where we declare our variables 
    let message= "I love programming"
    let age =20
    let color="red"
    let country="China"
    let number=49
    let stream="kifaru"
    return(
        <div>
            <h1>Understanding variables in Reactjs</h1>
            {/* bind message veariable */}
            <h2>{message}</h2>
            {/* bind age variable  */}
            <p>Boniface will be {age}years old next summer</p>
            {/* bind color variable  */}
            <p>my car is{color}in colour</p>
            {/* bind country variable */}
            <p>i am from {country} by bus</p>
            {/* bind number variable  */}
            <p>i have {number}cars</p>
            {/* bind stream variable  */}
            <p>by best car is {stream}without a navel</p>            

        </div>
    )
}

export default Secondcomponent