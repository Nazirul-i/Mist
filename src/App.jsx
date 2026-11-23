import SideBar from "./SideBar"
import TopBar from "./TopBar"
import { AlbumCardRow, SongCardCol } from "./CardWrapper.jsx"


function App() {

  return (
    <>
      <div className='flex h-screen bg-hello overflow-hidden' >

        <SideBar />

        {/* main Content */}
        <div className='flex-1 overflow-hidden h-full bg-[hsl(80,14%,3%)] rounded-l-3xl'>
          <TopBar />
          <AlbumCardRow/>
          <SongCardCol/>
          
        </div>

      </div>
    </>
  )
}

export default App