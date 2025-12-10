import "../../styles/all.css"
import "./navbar.css"
import menu from "../../photo/menu.png"
import video from "../../photo/video.png"
import camera from "../../photo/camera.png"
import sqaure from "../../photo/sqauee.png"
import person from "../../photo/person.png"

function Navbar({togglenavbar}){
    return(
        <>
        <nav>
            <div className="logo">
                <i class="fa-solid fa-bars navbar" onClick={togglenavbar}></i>     
                <h4> <i class="fa-brands fa-youtube"></i> Video Tube</h4>

            </div>
            <div className="search">
                <input type="text" placeholder="Search Item" name="" id="" />

            </div>
            <div className="icons">
                <img src={camera} alt="" />
                <img src={sqaure} alt="" />
                <img src={person} alt="" />


            </div>

        </nav>
        </>
    )
}
export default Navbar