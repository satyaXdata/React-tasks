import React from "react";
import './Task1.css'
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
                <div className="food-main-food-con">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkpD80HEkCS6ndSfjYTjTtXbNP4Iw1zMq3IVWSH_L08lRZSfVH5rzW68Uo&s=10" alt="pizza" />
                    <div className="food-main-food-con-text"><h4>Margherita Pizza</h4>
                    <h3>$249</h3></div>
                    <p className="paragraph">Classic cheese &tomato</p>
                    <hr />
                    <div className="rate-con"><p>⭐ 4.5</p> <p>25-30 min</p></div>
                </div>
        
            <div className="food-main-food-con">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgxSv76_3d4__bXrCFLvkIdkPVCuFVB0q3pSsvkLJSaQ&s=10" alt="Cheese Burger" />
                    <div className="food-main-food-con-text"><h4>Cheese Burger</h4>
                    <h3>$149</h3></div>
                    <p className="paragraph">Juicy and full of flavour</p>
                    <hr />
                    <div className="rate-con"><p>⭐ 4.3</p> <p>20-25 min</p></div>
                </div>
            
            <div className="food-main-food-con">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDN8DTFLV-c2lKlRjqEq_ja9S0OAg36vCAk7r80C5G6g&s=10" alt="Chicken Biryani" />
                    <div className="food-main-food-con-text"><h4>Chicken Biryani</h4>
                    <h3>$299</h3></div>
                    <p className="paragraph">Aromatic dum biryani</p>
                    <hr />
                    <div className="rate-con"><p>⭐ 4.8</p> <p>30-35 min</p></div>
                </div>
            <div className="food-main-food-con">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkK1SqVWdQ2tRZk2IdpJCySX05TpHCws4e4c2Q7Z-InA&s=10" alt="chocolate Browine" />
                    <div className="food-main-food-con-text"><h4>Chocolate Browine</h4>
                    <h3>$99</h3></div>
                    <p className="paragraph">Rich and fudgy delight</p>
                    <hr />
                    <div className="rate-con"><p>⭐ 4.6</p> <p>15-20 min</p></div>
                </div>
            </div>
        </div>
        </>
    )
}
export default FoodCart