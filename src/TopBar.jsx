
import { TextButton } from "./Buttons"

function TopBar() {
  return (
    <div className="m-3">

      <div className=" flex justify-center gap-16">
        <TextButton buttonText="New Releases"/>
        <TextButton buttonText="New Feed"/>
        <TextButton buttonText="Suffle Play"/>
        
      </div>
    </div>

  )
}

export default TopBar