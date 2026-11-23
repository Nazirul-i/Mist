import PropTypes, { func } from 'prop-types'

export function SquareCard({ name = "album name", num = 0 }) {
    return (
        <div className=" w-fit p-4 flex flex-col items-end">
            <div className="w-60 text-4xl font-bold ">
                {/* {num} */}
            </div>
            <div>
                <img className='rounded-md' height={180} width={180} src="https://placehold.co/180" alt="cover art" />
                <div className="text-red-50">
                    <div> {name} </div>
                </div>
            </div>

        </div>
    )
};

SquareCard.PropTypes = {
    name: PropTypes.string,
    num: PropTypes.number
}

export function RectangularCard() {
    return (
        <div className='flex justify-between w-full items-center'>
            <div className='flex gap-6 items-center'>
                <img className='rounded-md' src="https://placehold.co/60" alt="" />
                <div className='flex flex-col text-white'>
                    <span>Title</span>
                    <span>Artist Name</span>
                </div>
            </div>
            <div className='text-white'>
                <span>00:00</span>
                <button>A</button>
            </div>
        </div>
    )
}