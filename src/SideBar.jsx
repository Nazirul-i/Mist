
import { MediumButton } from './Buttons.jsx'

function SideBar() {

  return (
    <>
        {/* side Bar */}
        <div className=' flex flex-col gap-10 flex-none px-10 py-5 h-full w-60 bg-clear-white shadow-[1px_0px_8px_hsla(0,0%,80%,0.30)]'>
          <div className='text-xl font-bold text-grey-70'>
            Library
          </div>
          <div className='flex flex-col gap-4'>
            <MediumButton buttonText='Browse' />
            <MediumButton buttonText='Songs' />
            <MediumButton buttonText='Albums' />
            <MediumButton buttonText='Artists' />
            <MediumButton buttonText='Radio' />
          </div>

          <div className='flex flex-col gap-4'>
            <MediumButton buttonText='My Music' />
            <MediumButton buttonText='Recently Played' />
            <MediumButton buttonText='Favorite Songs' />
            <MediumButton buttonText='Local FIles' />
          </div>
        </div>
    </>
  )
}

export default SideBar