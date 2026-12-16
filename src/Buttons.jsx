export function TextButton({ buttonText = "Hello" }) {

    return (
        <button className="text-mute-white">
            {buttonText}
        </button>
    )
}

export function MediumButton({ buttonText = "Browse" }) {
    return (
        <div className="h-9 px-2 py-3 w-full hover:scale-105 hover:translate-x-1">
            <button className="text-1xl text-mute-white">
                {buttonText}
            </button>
        </div>
    )

}
