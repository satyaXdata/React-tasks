import React , {Component} from 'react'
import MoviesCards from './MovieCards'
let movie=[
    {
        id:1,
        url:"assets/bahubali.jpg",
        name:"BAAHUBALI"
    },
    {
        id:2,
        url:"assets/dasara.jpg",
        name:"DASARA"
    },
    {
        id:3,
        url:"assets/devera.webp",
        name:"DEVARA"
    },
    {
        id:4,
        url:"assets/hanuman.jpg",
        name:"HANUMAN"
    },
    
    {
        id:5,
        url:"assets/jersey.avif",
        name:"JERSEY"
    },
    {
        id:6,
        url:"assets/kubera.jpg",
        name:"KUBERAA"
    },
    {
        id:7,
        url:"assets/leo.jpg",
        name:"LEO"
    },{
        id:8,
        url:"assets/maaintibangaram.webp",
        name:"MAA INTI BANGARAM"
    },
    {
        id:9,
        url:"assets/major.jpg",
        name:"MAJOR"
    },
    {
        id:10,
        url:"assets/scene.jpg",
        name:"SCENE"
    },
    {
        id:11,
        url:"assets/sitaramam.jpg",
        name:"SITA RAMAM"
    },{
        id:12,
        url:"assets/uhalugusagusa.jpg",
        name:"OOHALU GUSAGUSALADE"
    }

]
export default class MovieContainer extends Component{
render(){
    return(
        <div className='movie-container'>
        {movie.map((cv)=>{
            return <MoviesCards url={cv.url} name={cv.name} id={cv.id} />
            })
        }
        </div>
    )
}
}
