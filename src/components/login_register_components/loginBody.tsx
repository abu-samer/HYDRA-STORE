import { useNavigate } from 'react-router-dom';
import '../../tailwindFile.css'

const LoginBody:any = () =>
{
    const navigate = useNavigate();
    const handleClick:any = () =>
    {
        navigate("/products-info"); //Change it to main menu
    }

    const goToRegister:any = () =>
    {
        navigate("/register");
    }
    
    return(
        <>
            <div className="flex flex-col justify-start w-full gap-1">
                <label htmlFor="Email" className="font-bold text-gray-500">Email Address *</label>
                <input type="email" id="Email" name="Email" placeholder="name@domain.com" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
            </div>

            <div className="flex flex-col justify-start w-full gap-1">
                <label htmlFor="Password" className="font-bold text-gray-500">Password *</label>
                <input type="password" id="Password" name="Password" placeholder="Enter your password" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
            </div>

            <button type="submit" onClick={handleClick} className="bg-blue-600 hover:bg-blue-900 transition-colors w-full h-[50px] rounded-lg text-white font-bold cursor-pointer">Login</button>

            <div className="flex flex-row gap-1 text-sm">
                <div className="text-gray-500">Don't have an account?</div>
                <a href="register.html" onClick={goToRegister} className="text-blue-700 font-bold hover:underline">Register Now</a>
            </div>
        </>
    )
}

export default LoginBody;