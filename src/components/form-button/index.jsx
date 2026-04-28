import Spinner from "../spinner/spinner";

const FormButton = ({
  type,
  bntText,
  onMouseOver,
  btnClassName,
  onClick,
  btnTxtClassName,
  isLoading,
}) => {
  return (
    <>
      <button
        type={type ? type : "button"}
        className={`bg-[#179676]!  cursor-pointer ${btnClassName}`}
        onClick={onClick}
        onMouseOver={onMouseOver}
      >
        <h1
          className={`text-[16px]   text-white text-center py-[1rem] ${btnTxtClassName}`}
        >
          {isLoading ? <Spinner /> : bntText}
        </h1>
      </button>
    </>
  );
};

export default FormButton;
