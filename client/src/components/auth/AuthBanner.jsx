const AuthBanner = () => {
  return (
    <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-r from-blue-700 to-indigo-700 text-white p-10">

      <h1 className="text-6xl font-bold mb-6">
        TalentBridge
      </h1>

      <p className="text-lg text-center max-w-md leading-8">
        Find jobs, connect with recruiters, and build your dream career.
      </p>

    </div>
  );
};

export default AuthBanner;