import React, {useState} from 'react'
import './task4.css'
export default function Task4() {
    let [like,setLike]=useState("🤍 504 LIKES")

  return (
    <div>
      <div className="card">
        <div className="card-head">
            <div className="head-circle">
                <div className="profile"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA6NqZn41wtznuQ9mBLW309haEln-0WNs_f13OdG2xLg&s=10" alt="profile" /></div>
            </div>
            <h4>mr.Fauzi</h4>
        </div>
        <div className="card-img"><img src="https://cdn.district.in/movies-assets/images/cinema/fauzi-poster-1f9651b0-d106-11f1-8ae8-ddcf4202e504.jpg" alt="Fauzi" /></div>
        <div className="cont-foot"><button onClick={()=>like==="🤍 504 LIKES"?setLike("❤️ 505 LIKES"):setLike("🤍 504 LIKES")}>{like}</button>
        <p className='tags'>#FAUZI #ACTORPRABHAS #MAR19</p>
        <p className='time'>2 HOURS AGO</p>
        </div>
      </div>
    </div>
  )
}
