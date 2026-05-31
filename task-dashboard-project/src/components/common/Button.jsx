const Button = ({ text }) => {
  return (
    <button
  type="submit"
  className="
  w-full
  bg-blue-600
  hover:bg-blue-700
  text-white
  py-3
  rounded-lg
  font-semibold
  transition-all
  duration-300
  hover:scale-[1.02]
  active:scale-95
  "
>
  {text}
</button>
  );
};

export default Button;