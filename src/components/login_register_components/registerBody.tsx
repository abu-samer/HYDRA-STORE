import { useNavigate } from 'react-router-dom';
import '../../tailwindFile.css'

const RegisterBody:any = () =>
{
    const navigate = useNavigate();
    const handleClick:any = () =>
    {
        navigate("/products-info"); //Change it to main menu
    }

    const goToLogin:any = () =>
    {
        navigate("/login");
    }
    
    return(
        <>
            <div className="flex flex-col justify-start w-full gap-1">
                <label htmlFor="Name" className="font-bold text-gray-500">Full Name *</label>
                <input type="text" id="Name" placeholder="e.g Ayham Jamous" name="Name" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
            </div>

            <div className="flex flex-col justify-start w-full gap-1">
                <label htmlFor="Email" className="font-bold text-gray-500">Email Address *</label>
                <input type="email" id="Email" name="Email" placeholder="name@domain.com" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
                <div className="flex flex-col justify-start w-full gap-1">
                    <label htmlFor="Password" className="font-bold text-gray-500">Password *</label>
                    <input type="password" placeholder="Enter your password" id="Password" name="Password" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
                </div>

                <div className="flex flex-col justify-start w-full gap-1">
                    <label htmlFor="confirmPassword" className="font-bold text-gray-500">Confirm *</label>
                    <input type="password" placeholder="Confirm your password" id="confirmPassword" name="confirmPassword" className="w-full border-1 border-gray-300 bg-gray-100 rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600" required/>
                </div>
            </div>

            <button onClick={handleClick} type="submit" className="bg-blue-600 hover:bg-blue-900 transition-colors w-full h-[50px] rounded-lg text-white font-bold cursor-pointer">Create Account</button>

            <div className="flex flex-row gap-1 text-sm">
                <div className="text-gray-500">Already have an account?</div>
                <a href="login.html" onClick={goToLogin} className="text-blue-700 font-bold hover:underline">Login</a>
            </div>
        </>
    )
}

export default RegisterBody;