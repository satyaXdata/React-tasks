import React from "react";
import './Task1.css'
function Categories(){
    return(
        <>
        <div className="food-main-con">
            <div className="food-main-con-head">
                <p className="food-main-con-p">Explore</p>
                <h3>Browse by category</h3>
                <p class="para">Something delicious for every craving</p>
            </div>
            <div className="food-main-con-main">
                <div className="category-con">
                    <div className="category-emoji">🍕</div>
                    <p>Pizza</p>
                </div>
                <div className="category-con">
                    <div className="category-emoji">🍔</div>
                    <p>Burgers</p>
                </div>
                <div className="category-con">
                    <div className="category-emoji">🍛</div>
                    <p>Biryani</p>
                </div>
                <div className="category-con">
                    <div className="category-emoji">🍰</div>
                    <p>Desserts</p>
                </div>
            </div>
            
        </div>
        </>
    )
}
export default Categories