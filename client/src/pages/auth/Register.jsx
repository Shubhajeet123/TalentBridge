import AuthBanner from "../../components/auth/AuthBanner";
import RegisterForm from "../../components/auth/RegisterForm";

const Register = () => {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      <AuthBanner />

      <div className="flex items-center justify-center bg-gray-100 px-6">
        <RegisterForm />
      </div>

    </div>
  );
};

export default Register;