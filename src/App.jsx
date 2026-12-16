import SideBar from "./SideBar"

import TopBar from "./TopBar"
import { AlbumCardRow, SongCardCol, PlaylistCardWrapper, OnlineFriendsTab } from "./CardWrapper.jsx"
import { PlaylistCard, RectangularCard, SquareCard } from "./Cards.jsx"



function App() {

  return (
    <>
      <div className='flex h-screen w-screen bg-[hsl(210,17%,98%)] overflow-hidden' >

        <SideBar />

        {/* main Content  */}
        <div className="flex flex-col flex-1 min-w-0 min-h-0">
          <TopBar />

          <AlbumCardRow />

          <SongCardCol />

        </div>







        {/* Right Side Bar */}
        <div className="flex flex-col h-full w-[30%] right-0 shadow-[-1px_0px_8px_hsla(0,0%,80%,0.30)]">

          <div className=" flex justify-end m-3">
            <div className="w-10 h-10 bg-dark-90 rounded-full"></div>

          </div>
            <OnlineFriendsTab/>
            <img src="public\posters\sec_2\cover1.webp" alt="" />

          
          <PlaylistCardWrapper />

        </div>




      </div>
    </>
  )
}

export default App