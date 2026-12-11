import '../../tailwindFile.css'
import Rating from './fourthDiv_components/ratingComments'

const FourthDiv:any = () =>
{
    return (

        <div className="flex flex-col items-stretch rounded-2xl p-5 w-full max-w-6xl bg-white border border-gray-200"> {/* 4th div */}

            <div className="flex flex-col gap-3"> {/* rating */}

                <div className="flex flex-col items-center sm:justify-start p-5 bg-white"> {/* the ratio */}
                    <h1 className="text-4xl text-black font-bold">4.9</h1>
                    <div className="text-yellow-500">★★★★★</div>
                    <div className="text-gray-500">Based on 142 verified orders</div>
                    <div className="text-green-500 bg-green-200 rounded-2xl p-2 mt-2">98% Would Recommend</div>
                </div>

                <div className="flex flex-col w-full gap-6"> {/* ratings */}
                    <h2 className="text-3xl text-black font-bold">Verified Customer Feedback</h2>

                    {/* rating 1 */}
                    <Rating name="Elena Lindqvist" review="The build quality is astonishing. The tactile response and natural acoustic balance exceeded my expectations. Delivered in 2 days to Gothenburg in immaculate condition."></Rating>
                    
                    {/* rating 2 */}
                    <Rating name="Marcus Thorne" review="Clean lines, beautiful materials, and zero unnecessary fluff. You can instantly tell Hydra Nordic Lab spent obsessive hours on every detail."></Rating>

                </div>

            </div>
        </div>
    )
}

export default FourthDiv;