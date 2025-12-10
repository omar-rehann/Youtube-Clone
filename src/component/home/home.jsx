import { Link } from "react-router-dom";
import "../../styles/cards.css"
import "../../styles/similar.css"
import { useEffect, useState } from "react"
function Home (){
    const [video,setvideo]=useState([]);
    const api_key="AIzaSyBVqKAp8xv2B2LyYuxPVK27hkXkptroNgY";
    useEffect(()=>{
        async function getdata() {
            const result=await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=US&maxResults=20&key=${api_key}`)
         const data= await  result.json();
          const final = data.items.map(v => ({
                id: v.id,
                title: v.snippet.title,
                img: v.snippet.thumbnails.high.url,
                channel: v.snippet.channelTitle,
                views: v.statistics.viewCount,
      }));
      setvideo(final)
        }
        getdata()
    },[])
    return(
        <>
        <div className="cards">
  {video.map((e) => (
    <Link to={`/video/${e.id}`} key={e.id} className="card">
      <div className="image">
        <img src={e.img} alt="" />
      </div>

      <div className="title">
        <h4>{e.title}</h4>
        <h6>{e.channel}</h6>
        <p>
          • {Number(e.views).toLocaleString()} Views <br />
          2 days ago
        </p>
      </div>
    </Link>
  ))}
</div>

        </>
    )
}
export default Home