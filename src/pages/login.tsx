import '../tailwindFile.css'
import LoginHeader from '../components/login_register_components/loginHeader'
import LoginBody from '../components/login_register_components/loginBody'

const Login:any = () =>
{
    return(
        <body className="bg-gray-50">
            <main>
                <section className="flex flex-row justify-center items-center min-h-screen p-4">
                    <form className="flex flex-col justify-center px-10 py-10 border-2 border-gray-300 w-full max-w-[500px] items-center gap-5 bg-white rounded-2xl shadow-lg">
                        
                        <LoginHeader></LoginHeader>
                        <LoginBody></LoginBody>

                    </form>
                </section>
            </main>
        </body>
    )
}

export default Login;