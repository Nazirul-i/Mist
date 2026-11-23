
import { TextButton } from "./Buttons"

function TopBar(){
return(
          <div className="flex justify-between px-5 py-3 ">
            <div>
              {"Artist > Top 2023"}
            </div>
            <div className="flex gap-16">
              <TextButton buttonText="New Releases" />
              <TextButton buttonText="New Feed" />
              <TextButton buttonText="Suffle Play" />
            </div>
            <div>
              Acconts
            </div>

          </div>

)
}

export default TopBar