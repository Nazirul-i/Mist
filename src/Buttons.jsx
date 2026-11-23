export function TextButton({ buttonText = "Hello" }) {

    return (
        <button className="text-[#848384]">
            {buttonText}
        </button>
    )
}

export function MediumButton({ buttonText = "Browse" }) {
    return (
        <div className="h-9 px-2 py-3 w-full hover:scale-105">
            <button className="text-1xl text-[#848384]">
                {buttonText}
            </button>
        </div>
    )

}
