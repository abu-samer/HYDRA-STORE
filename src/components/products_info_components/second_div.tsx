import '../../tailwindFile.css'

const SecondDiv:any = () =>
{
    return (
        <div className="flex flex-col gap-3 p-5 lg:w-[60%] rounded-2xl bg-white border border-gray-200"> {/* 2nd div */}
            <h1 className="text-2xl text-black font-bold">🛡 Brand Origin & Manufacturing</h1>
            <h6 className="text-gray-500">Engineered and hand-assembled at Hydra Nordic Lab AB, Stockholm, Sweden. Built with recycled acoustic beryllium drivers and anodized aerospace frame.</h6>
                            
            <div className="flex flex-row flex-wrap gap-3">
                <span className="text-blue-600 font-bold border-1 border-blue-200 rounded-2xl pl-2 pr-2">🕑 Batch Tested & Certified</span>
                <span className="text-blue-600 font-bold border-1 border-blue-200 rounded-2xl pl-2 pr-2">✓ Zero Waste Facility</span>
                <span className="text-blue-600 font-bold border-1 border-blue-200 rounded-2xl pl-2 pr-2">^ ISO 14001 Compliant</span>
            </div>

            <div className="flex flex-col border-1 border-gray-200 bg-blue-50 p-5 rounded-lg">
                <div className="text-gray-500 font-bold">Authenticity Guarantee</div>
                <div className="text-black font-bold">SN: HYD-AUDIO-9482-SE</div>
            </div>
        </div>
    )
}

export default SecondDiv;