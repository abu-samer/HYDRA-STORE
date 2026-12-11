import '../../../tailwindFile.css'

const TechnicalSpecification:any = (props:any) =>
{
    return (
        <div className="flex flex-row justify-start gap-8 border-b-1 border-b-gray-200 pb-2">
            <span className="text-gray-500 font-bold">{props.title}</span>
            <span className="text-black font-bold">{props.details}</span>
        </div>
    )
}

export default TechnicalSpecification;