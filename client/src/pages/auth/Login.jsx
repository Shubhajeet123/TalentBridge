import AuthBanner from "../../components/auth/AuthBanner";
import LoginForm from "../../components/auth/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      <AuthBanner />

      <div className="flex items-center justify-center bg-gray-100 px-6">
        <LoginForm />
      </div>

    </div>
  );
};

export default Login;