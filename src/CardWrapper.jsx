import { RectangularCard, SquareCard, PlaylistCard, ProfileCards } from "./Cards.jsx"

export function AlbumCardRow() {
    return (
        <div className='flex flex-col h-fit min-h-0 shrink-0 mx-4'>
            <div className="flex w-full items-center gap-4 my-4">
                <div className="text-grey-70 shrink-0 text-xl">Top Albums</div>

            </div>
            <div className="flex flex-1 overflow-y-hidden overflow-x-auto scrollbar-none">
<<<<<<< HEAD
                <SquareCard image="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.gRs_qZQgQGJtFRxbBZG8OwHaEX%3Fpid%3DApi&f=1&ipt=ed28f8d5314faff4ca88af83b1ddea4ccb53094e471cf2cab2b0a272028d7f42&ipo=images" name="Midnight Dreams" singer="Nnen" />
                <SquareCard image="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.gRs_qZQgQGJtFRxbBZG8OwHaEX%3Fpid%3DApi&f=1&ipt=ed28f8d5314faff4ca88af83b1ddea4ccb53094e471cf2cab2b0a272028d7f42&ipo=images" name="Golden Hour" singer="Len Roc" />
=======
                <SquareCard image="posters/sec_2/cover1.webp" name="Midnight Dreams" singer="Nnen" />
                <SquareCard image=".\posters\sec_2\cover2.webp" name="Golden Hour" singer="Len Roc" />
>>>>>>> 6119ccdaee266a7bb580347934153995d0f486ac
                <SquareCard image="public\posters\sec_2\cover3.webp" name="Ocean Echoes" singer="Alex Morgan" />
                <SquareCard image="public\posters\sec_2\cover4.webp" name="Lost in Paradise" singer="Sarah Blake" />
                <SquareCard image="public\posters\sec_2\cover5.webp" name="Neon Nights" singer="Chris Taylor" />
                <SquareCard image="public\posters\sec_2\cover6.webp" name="Afterglow" singer="Mia Rivers" />
                <SquareCard image="public\posters\sec_2\cover7.webp" name="Velvet Skies" singer="Noah Kade" />
                <SquareCard image="public\posters\sec_2\cover8.webp" name="Summer Memories" singer="Emma Rose" />
                <SquareCard image="public\posters\sec_2\cover9.webp" name="Chasing Stars" singer="Daniel Reed" />

            </div>
        </div>
    )
}

export function SongCardCol() {
    return (
        <div className="flex flex-col w-full h-full min-h-0 min-w-0 shrink-0 p-4">

            {/* Header */}
            <div className="flex w-full items-center gap-4 shrink-0 mb-2">
                <div className="text-xl text-gray-700">
                    Popular Songs
                </div>
            </div>

            {/* Scrollable area */}
            <div className="flex flex-col flex-1 min-h-0 gap-2 p-4 overflow-y-auto scrollbar-none">



                <RectangularCard name="Midnight Dreams" singer="Nnen" time="03:22" image="./posters/sec1/cover1.webp" />
                <RectangularCard name="Paradise" singer="Len Roc" time="02:02" image="public\posters\sec_1\cover2.webp" />
                <RectangularCard name="Golden Hour" singer="JVKE" time="03:29" image="public\posters\sec_1\cover3.webp" />
                <RectangularCard name="Ocean Eyes" singer="Billie Eilish" time="03:20" image="public\posters\sec_1\cover4.webp" />
                <RectangularCard name="Afterglow" singer="Ed Sheeran" time="03:05" image="public\posters\sec_1\cover5.webp" />
                <RectangularCard name="Starboy" singer="The Weeknd" time="03:50" image="public\posters\sec_1\cover6.webp" />
                <RectangularCard name="Dancing Alone" singer="Luna Grey" time="02:48" image="public\posters\sec_1\cover7.webp" />
                <RectangularCard name="Falling Slowly" singer="James Arthur" time="03:41" image="public\posters\sec_1\cover8.webp" />
                <RectangularCard name="Neon Lights" singer="Chris Taylor" time="03:16" image="public\posters\sec_1\cover9.webp" />
                <RectangularCard name="Lost in Time" singer="Ariana Rose" time="04:02" image="public\posters\sec_1\cover10.webp" />
                <RectangularCard name="Summer Nights" singer="Lauv" time="02:56" image="public\posters\sec_1\cover1.webp" />
                <RectangularCard name="Velvet Skies" singer="Noah Kade" time="03:34" image="public\posters\sec_1\cover2.webp" />
                <RectangularCard name="Chasing Stars" singer="Mia Rivers" time="03:11" image="public\posters\sec_1\cover3.webp" />



            </div>
        </div>
    )
}

export function PlaylistCardWrapper() {
    return (
        <div className='flex flex-col h-3/6 min-h-0 shrink-0 mx-4'>
            <div className="flex w-full items-center gap-4 my-4">
                <div className="text-grey-70 shrink-0 text-xl">Created Playlists</div>
            </div>
            <div className="flex flex-col flex-1 gap-2 overflow-x-hidden overflow-y-auto scrollbar-none">

                <PlaylistCard image="https://placehold.co/72/333333/FFFFFF?text=Mix1" name="Late Night Vibes" songNo="30" totalTime="20:29" />
                <PlaylistCard image="https://placehold.co/72/444466/FFFFFF?text=Mix2" name="Chill Essentials" songNo="24" totalTime="18:42" />
                <PlaylistCard image="https://placehold.co/72/665544/FFFFFF?text=Mix3" name="Summer Hits" songNo="42" totalTime="35:16" />
                <PlaylistCard image="https://placehold.co/72/335566/FFFFFF?text=Mix4" name="Indie Discoveries" songNo="18" totalTime="12:54" />
                <PlaylistCard image="https://placehold.co/72/664455/FFFFFF?text=Mix5" name="Heartbreak Anthems" songNo="36" totalTime="28:10" />
                <PlaylistCard image="https://placehold.co/72/446644/FFFFFF?text=Mix6" name="Acoustic Mornings" songNo="21" totalTime="16:38" />
                <PlaylistCard image="https://placehold.co/72/554466/FFFFFF?text=Mix7" name="Electronic Dreams" songNo="50" totalTime="42:05" />
                <PlaylistCard image="https://placehold.co/72/665533/FFFFFF?text=Mix8" name="All Time Favourites" songNo="65" totalTime="51:32" />


            </div>
        </div>

    )

}

export function OnlineFriendsTab() {
    return (
        <div className="flex-1 min-h-0 min-w-0 flex flex-col">

            <div className="mx-4 flex flex-col flex-1 min-h-0">

                <div className="text-xl text-grey-70 shrink-0">
                    Friends
                </div>

                <div className="flex flex-wrap content-start my-7 gap-6 flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                    <ProfileCards image="/coverArt/Avatar/Oval-1.svg" name="Alex Morgan" />
                    <ProfileCards image="/coverArt/Avatar/Oval-2.svg" name="Sarah Blake" />
                    <ProfileCards image="/coverArt/Avatar/Oval-3.svg" name="James Wilson" />
                    <ProfileCards image="/coverArt/Avatar/Oval-4.svg" name="Emma Rose" />
                    <ProfileCards image="/coverArt/Avatar/Oval-5.svg" name="Noah Carter" />
                    <ProfileCards image="/coverArt/Avatar/Oval-6.svg" name="Mia Taylor" />
                    <ProfileCards image="/coverArt/Avatar/Oval-7.svg" name="Ethan Brooks" />
                    <ProfileCards image="/coverArt/Avatar/Oval-8.svg" name="Olivia Smith" />
                    <ProfileCards image="/coverArt/Avatar/Oval-9.svg" name="Lucas Reed" />
                    <ProfileCards image="/coverArt/Avatar/Oval-10.svg" name="Ava Mitchell" />
                </div>

            </div>
        </div>
    )



}
