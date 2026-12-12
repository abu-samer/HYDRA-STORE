const Rating:any = (props:any) =>
{
    return(
        <div className="flex flex-col gap-2 border-1 border-gray-200 p-4 rounded-2xl">
            <div className="flex flex-row flex-wrap gap-3 justify-start"> {/* rater info */}
                <div className="text-black font-bold">{props.name}</div>
                <div className="text-green-500 bg-green-200 font-bold pl-2 pr-2 rounded-2xl">✓ Verified Buyer</div>
                <div className="text-yellow-500 font-bold">★★★★★</div>
            </div>
            <div> {/* The review */}
                {props.review}
            </div>
        </div>
    )
}

export default Rating;