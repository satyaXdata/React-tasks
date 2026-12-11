import React from "react";
import './Task1.css'
let food=[
    {src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkpD80HEkCS6ndSfjYTjTtXbNP4Iw1zMq3IVWSH_L08lRZSfVH5rzW68Uo&s=10",alt:"pizza",
        about:"Margherita Pizza",para:"Classic cheese &tomato",price:"$249",rate:"⭐ 4.5",time:"25-30 min"
    },
    {src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgxSv76_3d4__bXrCFLvkIdkPVCuFVB0q3pSsvkLJSaQ&s=10",alt:"Cheese Burger",about:"Cheese Burger",para:"Juicy and full of flavour",price:"$149",rate:"⭐ 4.3",time:"20-25 min"},
    {src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDN8DTFLV-c2lKlRjqEq_ja9S0OAg36vCAk7r80C5G6g&s=10",alt:"Chicken Biryani",about:"Chicken Biryani",para:"Aromatic dum biryani",price:"$299",rate:"⭐ 4.8",time:"30-35 min"},
    {src:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkK1SqVWdQ2tRZk2IdpJCySX05TpHCws4e4c2Q7Z-InA&s=10",alt:"Chocolate Browine",about:"Chocolate Browine",para:"Rich and fudgy delight",price:"$99",rate:"⭐ 4.6",time:"15-20 min"}
]
function FoodCart(){
    return(
        <>
        
        <div className="food-main-con-2">
             <div className="food-main-con-head">
                <p className="food-main-con-p">CUSTOMER FAVOURITES</p>
                <h3>Popolar dishes</h3>
                <p class="para">Fresh picks,loved by everyone.</p>
            </div>
            <div className="food-main-con-main-down">
            {
                food.map((cv)=>{
                    return(
                    <div className="food-main-food-con">
                    <img src={cv.src} alt={cv.alt} />
                    <div className="food-main-food-con-text"><h4>{cv.about}</h4>
                    <h3>{cv.price}</h3></div>
                    <p className="paragraph">{cv.para}</p>
                    <hr />
                    <div className="rate-con"><p>{cv.rate}</p> <p>{cv.time}</p></div>
                </div>
                )})
            }
            </div>
        </div>
        </>
    )
}
export default FoodCart