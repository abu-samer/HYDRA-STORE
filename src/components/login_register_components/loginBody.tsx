import { useNavigate } from 'react-router-dom';

const LoginBody = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    navigate('/');
  };

  const goToRegister = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate('/register');
  };

  return (
    <>
      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Email" className="font-bold text-gray-500 dark:text-gray-400">
          Email Address *
        </label>
        <input
          type="email"
          id="Email"
          name="Email"
          placeholder="name@domain.com"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <div className="flex flex-col justify-start w-full gap-1">
        <label htmlFor="Password" className="font-bold text-gray-500 dark:text-gray-400">
          Password *
        </label>
        <input
          type="password"
          id="Password"
          name="Password"
          placeholder="Enter your password"
          className="w-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg h-10 p-2 focus:outline-none focus:border-blue-600"
          required
        />
      </div>

      <button
        type="submit"
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-900 transition-colors w-full h-[50px] rounded-lg text-white font-bold cursor-pointer"
      >
        Login
      </button>

      <div className="flex flex-row gap-1 text-sm">
        <div className="text-gray-500 dark:text-gray-400">Don't have an account?</div>
        <a
          href="/register"
          onClick={goToRegister}
          className="text-blue-700 dark:text-blue-400 font-bold hover:underline"
        >
          Register Now
        </a>
      </div>
    </>
  );
};

export default LoginBody;