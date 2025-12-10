import "./video.css"
import avater from "../../photo/avatar-01.png"
import avaterone from "../../photo/avatar-02.png"
import avatertwo from "../../photo/avatar-03.png"
import avaterthree from "../../photo/avatar-04.png"
import cardone from "../../photo/onecard.jpg"
import cardtwo from "../../photo/twocard.jpg"
import cardthree from "../../photo/threecard.jpg"
import cardfour from "../../photo/fourcard.jpg"
import cardfive from "../../photo/fivecard.jpg"
import cardsix from "../../photo/sixcard.jpg"
import cardseven from "../../photo/sevencard.jpg"
import cardeight from "../../photo/eightcard.jpg"
import cardnine from "../../photo/ninecard.jpg"
import cardten from "../../photo/tencard.jpg"
import cardeleven from "../../photo/elevencard.jpg"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

function Video(){
    const { id } = useParams() 
  const [videoData, setVideoData] = useState(null)
  const api_key = "AIzaSyBVqKAp8xv2B2LyYuxPVK27hkXkptroNgY"

  useEffect(() => {
    async function getallvideo() {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${id}&key=${api_key}`
      )
      const data = await res.json()
      if (data.items && data.items.length > 0) {
        setVideoData(data.items[0])
      }
    }
    getallvideo()
  }, [id])

if (!videoData) return <div>Loading video...</div>
  const { snippet, statistics } = videoData
    return(
        <>
        <div className="video">
            <div className="left">
               <div className="video-player">
          <iframe
            width="100%"
            height="500"
            src={`https://www.youtube.com/embed/${id}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={snippet.title}
          ></iframe>
        </div>
                <div className="name_video">
                    <h3>{snippet.title}</h3>
                    <span>{snippet.description.slice(0,800)}</span>
                </div>
                <hr />
                <div className="icon">
                    <div className="view">
                        <h4><i class="fa-solid fa-eye"></i> {statistics.viewCount}</h4>
                    </div>
                    <div className="likes">
                        <h4><i class="fa-solid fa-thumbs-up"></i>{statistics.likeCount}</h4>
                        <h4><i class="fa-solid fa-thumbs-down"></i>12K</h4>
                        <h4><i class="fa-solid fa-share"></i>Share</h4>
                        <h4><i class="fa-solid fa-comment"></i>{statistics.commentCount}</h4>
                    </div>
                </div>
                <div className="person">
                    <div className="image">
                        <img src={avater} alt="" />
                    </div>
                    <div className="text">
                       <div className="info">
                         <h2>Masicka</h2>
                        <span>1M Subscribers</span>
                       </div>
                       <div className="subscripe">
                        <button>Subscripe</button>
                       </div>
                    </div>
                    
                </div>
                <hr />
                <div className="comments">
                    <div className="start">
                        <h4>9K Comments</h4>
                    </div>
                    <div className="all_comment">
                       <div className="one">
                         <div className="image">
                            <img src={avater} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ onanalive <span>10 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avater} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ joly bike <span>11 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterone} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ alex noas <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avatertwo} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ Lexandra Faws <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ ahmedrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterone} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ alirehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ kerian lee <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avatertwo} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ hafqqm okaa <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avater} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterone} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterone} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avatertwo} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                       </div>
                        <div className="one">
                         <div className="image">
                            <img src={avaterone} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avater} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avatertwo} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avater} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>
                       <div className="one">
                         <div className="image">
                            <img src={avaterthree} alt="" />
                        </div>
                        <div className="text">
                            <h3>@ omarrehan <span>7 Minutes Ago</span></h3>
                            <h4>1Syde</h4>
                            <span>  <i class="fa-solid fa-thumbs-up"></i>1</span>
                            <span> <i class="fa-solid fa-thumbs-down"></i>2</span>
                        </div>
                        
                       </div>

                    </div>
                </div>  
                             



            </div>
<div className="right">

  <div className="card">
    <div className="image"><img src={cardone} alt="" /></div>
    <div className="text">
      <p className="title">JLEXIS X MICHAEL FLORES X SHADOW BLOW – ME TOCÓ VERTE BRILLAR</p>
      <span className="channel">AlofokeMusic</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 3.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 187K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 4 days ago</span>
        <br />
      </div>
    </div>
  </div>

  <div className="card">
    <div className="image"><img src={cardtwo} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – JLEXIS x Shadow Blow</p>
      <span className="channel">AlofokeMusic</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 2.8M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 117K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 2 days ago</span>
        <br />
      </div>
    </div>
  </div>

  <div className="card">
    <div className="image"><img src={cardthree} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR (Video Oficial) 2025</p>
      <span className="channel">AlofokeMusic • 2.1M subscribers</span>
       <div className="views">
        <span><i className="fa-solid fa-eye"></i> 1.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 200K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 14 days ago</span>
        <br />
      </div>
    </div>
  </div>

  <div className="card">
    <div className="image"><img src={cardfour} alt="" /></div>
    <div className="text">
      <p className="title">JLEXIS x Shadow Blow – Me Tocó Verte Brillar (Letra)</p>
      <span className="channel">Letras Urbanas</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 5.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 199K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>

  <div className="card">
    <div className="image"><img src={cardfive} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
 <div className="card">
    <div className="image"><img src={cardsix} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
 <div className="card">
    <div className="image"><img src={cardseven} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
   <div className="card">
    <div className="image"><img src={cardeight} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
   <div className="card">
    <div className="image"><img src={cardnine} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
   <div className="card">
    <div className="image"><img src={cardten} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
   <div className="card">
    <div className="image"><img src={cardeleven} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
   <div className="card">
    <div className="image"><img src={cardtwo} alt="" /></div>
    <div className="text">
      <p className="title">ME TOCÓ VERTE BRILLAR – Live Session</p>
      <span className="channel">Alofoke Radio Show</span>
      <div className="views">
        <span><i className="fa-solid fa-eye"></i> 9.2M views</span>
        <br />
        <span><i className="fa-solid fa-thumbs-up"></i> 387K likes</span>
        <br />
        <span><i className="fa-solid fa-clock"></i> 1 days ago</span>
        <br />
      </div>
    </div>
  </div>
</div>

        </div>
        </>
    )
}
export default Video