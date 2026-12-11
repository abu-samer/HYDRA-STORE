import '../tailwindFile.css'
import FirstDiv from "../components/products_info_components/first_div";
import SecondDiv from '../components/products_info_components/second_div';
import ThirdDiv from '../components/products_info_components/third_div';
import FourthDiv from '../components/products_info_components/fourth_div';

const ProductsInfo:any = () =>
{
    /*const GetData:any = async() =>
    {
        const response:any = await fetch("https://6b0e733a9c7de9cee4063c7a.mockapi.io/api/v1/ApiTest");
        const data:any = response.json();
    }*/

    return (

        <main className="flex flex-col items-center w-full">
            <section className="flex flex-col items-center">
                <div className="flex flex-col items-center p-5 gap-3">
                    <FirstDiv></FirstDiv>
                    
                    <div className="flex flex-col lg:flex-row justify-center gap-5 rounded-2xl w-full max-w-6xl">
                        <SecondDiv></SecondDiv>
                        <ThirdDiv></ThirdDiv>
                    </div>

                    <FourthDiv></FourthDiv>

                </div>
            </section>
        </main>
    )
}

export default ProductsInfo;