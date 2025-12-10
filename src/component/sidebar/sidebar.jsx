import { Link } from "react-router-dom";


import "../../styles/all.css"
import "../sidebar/sidebar.css"
import avatarone from "../../photo/avatar-01.png"
import avatartwo from "../../photo/avatar-02.png"
import avatarthree from "../../photo/avatar-03.png"


function Sidebar({isopen}) {
    return (
        <div className="sidebar"  style={{ left: isopen ? "0px" : "-500px" }}>
            <ul className="menu">
                <li>
                    <Link to="/home"><i class="fa-solid fa-house"></i></Link>

                    <Link to="/home">Home</Link>

                </li>
                <li>
   
                    <Link to="/gamming"><i class="fa-solid fa-gamepad"></i> </Link>

                    <Link to="/gamming">Gamming</Link>
                </li>
                <li>
                                        <Link to="/car">                    <i class="fa-solid fa-car"></i>
</Link>

                    <Link to="/car">Automatic</Link>
                </li>
                <li>
<Link to="/sports"><i class="fa-solid fa-football"></i> 
</Link>

<Link to="/sports">Sports</Link>

                </li>
                <li>
                                        <Link to="/tecnolgy">                    <i class="fa-solid fa-code"></i>   
</Link>

                    <Link to="/tecnolgy">Tecnolgy</Link>
                       </li>
                <li>
                    <Link to="/tv"><i class="fa-solid fa-tv"></i>     
</Link>

                    <Link to="/tv">Entertainment</Link>

                </li>
                <li>
                                                <Link to="/music">                        <i class="fa-solid fa-music"></i>
</Link>

                        <Link to="/music">Music</Link>

                </li>
                <li>
                                                <Link to="/blog">                        <i class="fa-solid fa-blog"></i>
</Link>

                        <Link to="/blog">Blog</Link>

                </li>
                <li>
                                        <Link to="/news">                    <i class="fa-solid fa-newspaper"></i>
</Link>

                    <Link to="/news">News</Link>

                </li>
            </ul>

            <div className="subscribe">
                <h4>Subscribe</h4>
                <hr />
                <div className="person_subscribe">
                    <div className="personone">
                      <img src={avatarone} alt="" />
                      <h5>Omar Rehan</h5>

                    </div>
                     <div className="personone">
                      <img src={avatartwo} alt="" />
                      <h5>Alora Jenson</h5>

                    </div>
                     <div className="personone">
                      <img src={avatarthree} alt="" />
                      <h5>Onana Oktaput</h5>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
