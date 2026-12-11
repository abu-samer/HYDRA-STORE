import '../../../tailwindFile.css'

const PrinciplesComponent:any = (props:any) =>
{
    return(
        <div className="flex flex-col bg-white p-5 rounded-2xl border-1 border-gray-300 gap-3"> {/* Principle 1 */}
            <span className="flex flex-row justify-center items-center w-[50px] h-[50px] border-1 bg-blue-100 border-gray-300 p-5 rounded-2xl">{props.emoji}</span>
            <div className="text-2xl text-black font-bold">{props.text1}</div>
            <div className="text-gray-500">{props.text2}</div>
        </div>
    )
}

export default PrinciplesComponent;