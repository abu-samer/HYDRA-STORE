import '../../tailwindFile.css'

const AboutMaterials:any = () =>
{
    return(
        <div className="flex flex-col w-full bg-white p-5 rounded-2xl border-1 border-gray-300 gap-3"> {/* Materials & Craft from Stockholm div */}
            <h1 className="text-3xl text-black font-bold">⭐ Materials & Craft from Stockholm</h1>
            <h6 className="text-gray-500">Our Stockholm workshop collaborates directly with Swedish foundries and certified ethical artisans across the Nordic region. By sourcing only conflict-free aerospace alloys, 100% recycled circuit substrate traces, and water-repellent biological coatings, we prove that uncompromising modern luxury can thrive in complete harmony with the planet.</h6>

            <div className="flex flex-row flex-wrap justify-between gap-2"> {/* these blue stuffs */}
                <span className="text-[12px] text-blue-600 font-bold bg-blue-50 rounded-4xl p-2 border-1 border-blue-200">100% Recycled Aluminum</span>
                <span className="text-[12px] text-blue-600 font-bold bg-blue-50 rounded-4xl p-2 border-1 border-blue-200">OEKO-TEX Certified Merino Fleece</span>
                <span className="text-[12px] text-blue-600 font-bold bg-blue-50 rounded-4xl p-2 border-1 border-blue-200">Plastic-Free Biodegradable Pulp</span>
                <span className="text-[12px] text-blue-600 font-bold bg-blue-50 rounded-4xl p-2 border-1 border-blue-200">Nordic Eco-Label Compliant</span>
            </div>
        </div>
    )
}

export default AboutMaterials;