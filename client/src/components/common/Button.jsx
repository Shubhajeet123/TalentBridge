const Button = ({ children, type = "button" }) => {
  return (
    <button
      type={type}
      className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 duration-300"
    >
      {children}
    </button>
  );
};

export default Button;