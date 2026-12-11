import '../../tailwindFile.css'
//import { Link } from 'react-router-dom';

const FirstDiv:any = ({products}:any) =>
{
    return (

        <div className="flex flex-col lg:flex-row bg-white p-5 rounded-2xl w-full max-w-6xl border border-gray-200"> {/* the first section (div) of the product */}
            <div className="flex flex-row justify-center items-center">
                <img src={products.Price} alt={products.Name} className="max-w-[400px] w-full h-auto object-contain"/>
            </div>
                        
            <div className="flex flex-col p-5 gap-8"> {/* The product informations next to the image */}
                <h6 className="text-blue-700 font-bold">{products.Category}</h6>
                <h1 className="text-4xl font-bold">Hydra Studio Wireless Headphones</h1>

                <div className="flex flex-row items-center gap-3">
                    <h1 className="text-4xl font-bold">{products.Price}$</h1>
                    <h4 className="text-orange-400 bg-orange-100 font-bold rounded-2xl px-2 py-1">★4.9 (142 reviews)</h4>
                </div>
                            
                <div className="text-gray-500">{products.Description}</div>

                <div className="flex flex-row gap-2 justify-center lg:justify-start"> {/* Buttons */}
                    <button id="addToBagBtn" className="bg-blue-600 hover:bg-blue-900 transition-colors w-[70%] h-[50px] rounded-lg text-white font-bold cursor-pointer">Add to Shopping Bag</button>
                    <a href="shipping.html" className="bg-white hover:bg-blue-50 hover:border-blue-700 hover:text-blue-600 transition-colors w-[30%] h-[50px] rounded-lg text-black font-bold border-1 border-gray-200 flex items-center justify-center">Shipping Policy</a>
                </div>

                <div className="flex flex-row flex-wrap justify-start gap-5 text-gray-500">
                    <span>✓ In Stock & Ready to Ship</span>
                    <span>✓ 30-Day Risk-Free Trial</span>
                    <span>✓ Carbon-Neutral</span>
                </div>
            </div>
                        
        </div>
    )
}

export default FirstDiv;