import '../../tailwindFile.css'

const AboutBenefits:any = () =>
{
    return(
        <div className="flex flex-col sm:flex-row sm:justify-between w-full sm:gap-0 gap-5 border-1 border-gray-300 p-5 rounded-2xl bg-white"> {/* benefits */}
            <div className="flex flex-col items-center"> {/* benefit 1 */}
                <span className="text-blue-600 text-4xl font-bold">130+</span>
                <span className="text-gray-500 font-bold">Countries Reached</span>
            </div>

            <div className="flex flex-col items-center"> {/* benefit 2 */}
                <span className="text-blue-600 text-4xl font-bold">99.4%</span>
                <span className="text-gray-500 font-bold">Satisfaction Rate</span>
            </div>

            <div className="flex flex-col items-center"> {/* benefit 3 */}
                <span className="text-blue-600 text-4xl font-bold">100%</span>
                <span className="text-gray-500 font-bold">Carbon Offset Fulfillment</span>
            </div>
                        
            <div className="flex flex-col items-center"> {/* benefit 4 */}
                <span className="text-blue-600 text-4xl font-bold">24 Mo</span>
                <span className="text-gray-500 font-bold">Full Replacement Guarantee</span>
            </div>
        </div>
    )
}

export default AboutBenefits;