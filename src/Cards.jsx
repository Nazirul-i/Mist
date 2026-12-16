import PropTypes, { func } from 'prop-types'
import { useState, useEffect } from "react";





export function SquareCard({ image = "cover1.webp", name = "Album Name", singer = "None" }) {
    return (
        <div className=" w-fit h-fit p-4 flex flex-col items-end shrink-0 rounded-md grainy">
            <div>
                <img className='w-45 h-45 rounded-sm object-cover object-center' src={`${import.meta.env.BASE_URL}/posters/sec2/${image}`} alt={name} />
                <div className=''>
                    <div className="text-dark-90 font-semibold mt-4"> {name} </div>
                    <div className="text-grey-70 text-xs"> {singer} </div>
                </div>
            </div>

        </div>
    )
};

SquareCard.PropTypes = {
    name: PropTypes.string,
    num: PropTypes.number
}

export function RectangularCard({ image = "https://placehold.co/48", name = "Song", singer = "None", time = "00:00" }) {
    return (
        <div className='flex justify-between w-full h-fit items-center px-5 py-3 rounded-md bg-white hover:bg-white-5'>
            <div className='flex gap-6 items-center'>
                <img className="rounded-md w-12 h-12 object-cover shrink-0" src={`${import.meta.env.BASE_URL}/posters/sec1/${image}`}  alt={name} />
                <div className='flex flex-col '>
                    <span className='text-dark-90 font-semibold text-base'>{name}</span>
                    <span className='text-grey-60 text-sm'>{singer}</span>
                </div>
            </div>
            <div className='flex gap-3 items-center h-full'>
                <span className='text-[14px] leading-none text-grey-60 p-0'>{time}</span>
                <button>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path d="M16 0C16 8.83656 23.1634 16 32 16C23.1634 16 16 23.1634 16 32C16 23.1634 8.83656 16 0 16C8.83656 16 16 8.83656 16 0Z" fill="#E0E0E0" />
                    </svg>
                </button>
            </div>
        </div>
    )
}

export function PlaylistCard({ image = "https://placehold.co/72", name = "Playlist", songNo = "30", totalTime = "20:29" }) {
    return (

        <div className='flex h-fit bg-white gap-24 shrink-0 justify-between items-center p-4 rounded-2xl'>
            <div className='flex gap-2'>
                <img className='w-18 h-18 rounded-sm object-cover object-center' src={image} alt={name} />
                <div className='flex flex-col justify-center'>
                    <div className='flex flex-col '>

                        <span className='text-base font-semibold'>{name}</span>
                        {/* <span className='text-sm text-grey-70'>{"Discription"}</span> */}
                    </div>

                    <div className='flex gap-2'>
                        <span className='text-sm text-grey-70'>{songNo} songs</span>
                        <span className='text-sm text-grey-70'>•</span>
                        <span className='text-sm text-grey-70'>{totalTime}</span>
                    </div>
                </div>
            </div>
            <div>
                <div className='rounded-[50%] bg-amber-100 h-9 w-9'>

                </div>
            </div>
        </div>
    )

}

export function ProfileCards({ image = "https://placehold.co/120", name = "friend1" }) {
    return (
        <div className='flex flex-col items-center'>
            <img className="w-30 h-30 rounded-full shrink-0 border-2 border-dark-90" src={image} alt="" />
            <span className=''>{name}</span>

        </div>
    )
}