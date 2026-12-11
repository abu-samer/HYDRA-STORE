import { useNavigate } from 'react-router-dom';
import '../../tailwindFile.css'

const LoginHeader:any = () =>
{
    const navigate = useNavigate();
    const exitButton:any = () =>
    {
        navigate("/products-info"); //Change it to main menu
    }

    return (
        <div className="flex flex-row justify-between items-start w-full border-b-2 border-b-gray-200 pb-3">
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">Hydra Client Portal</h2>
                <h6 className="text-gray-500 text-sm">Access your curated orders and saved gear.</h6>
            </div>

            <a href="index.html" onClick={exitButton} className="flex items-center justify-center text-gray-500 font-bold rounded-full h-[40px] w-[40px] hover:bg-blue-50 hover:text-blue-600 transition-colors">
                X
            </a>
        </div>
    )
}

export default LoginHeader;