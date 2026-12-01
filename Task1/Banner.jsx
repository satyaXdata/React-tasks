import React from "react";
import "./Task1.css";
function Banner(){
    return(
        <>
        
        <div className="main-con">
            <div className="main-con-text"><p>GOOD FOOD, GOOD MOOD</p>
            <h1>Delicious food, Delivered to your door!</h1>
            <p>Discover your favourate meals from the best restaurants around you.</p>
            <div className="search-con"><input type="text" id="search-feild" /> <button className="btn">Search</button></div></div>
            <div className="main-con-img"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnQEy0gK1GyoY_mmJkNgpLxtZXJuyLZLB3OEL2y5oNnQ&s=10" alt="" /></div>
        </div>
        </>
    )
}
export default Banner