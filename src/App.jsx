import { BrowserRouter ,Route,Routes} from "react-router-dom";

import { useState } from "react";
import Navbar from "./component/navbar/navbar";
import Sidebar from "./component/sidebar/sidebar";
import Home from "./component/home/home";
import Gamming from "./component/gamming/gamming";
import Car from "./component/cars/car";
import Sport from "./component/sport/sport";
import Teconolgy from "./component/tecnolgy/tecnolgy";
import Music from "./component/music/music";
import Blog from "./component/blog/blog";
import News from "./component/news/new";
import Tv from "./component/tv/tv";
import Video from "./component/video/video"
function App() {
  const [isopen, setisopen] = useState(false);

  return (
    <>
      <BrowserRouter>
        <Navbar togglenavbar={() => setisopen(!isopen)} />

        <Routes>
          <Route path="*" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/gamming" element={<Gamming />} />
          <Route path="/car" element={<Car />} />
          <Route path="/sports" element={<Sport />} />
          <Route path="/tecnolgy" element={<Teconolgy />} />
          <Route path="/music" element={<Music />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/news" element={<News />} />
          <Route path="/tv" element={<Tv />} />
          <Route path="/video/:id" element={<Video />} />

        </Routes>

        <Sidebar isopen={isopen} />
      </BrowserRouter>
    </>
  );
}


export default App;