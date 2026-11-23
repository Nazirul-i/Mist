import { RectangularCard, SquareCard } from "./Cards.jsx"

export function AlbumCardRow() {
    return (
        <div className="w-full flex mx-4 overflow-x-auto overflow-y-hidden my-8 ">
            <SquareCard num={1} />
            <SquareCard num={2} />
            <SquareCard num={3} />
            <SquareCard num={4} />
            <SquareCard num={5} />
            <SquareCard num={6} />
            <SquareCard num={7} />
            <SquareCard num={8} />
            <SquareCard num={9} />
        </div>
    )
}

export function SongCardCol() {
    return (<>
        <div className='flex flex-col w-3/5 mt-8 h-full' >
        <div className='px-4 text-3xl text-white'>Popular Songs</div>
        <div className='flex flex-col gap-4 m-10 scrollbar-none overflow-x-hidden overflow-y-auto'>

            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
            <RectangularCard />
          </div>
        </div>
    </>
    )
}