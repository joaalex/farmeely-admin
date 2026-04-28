const SearchInput = ({
  placeholder,
  name,
  className,
  type,
  lClassName,
  labelText,
  onChange,
  img,
  dClassName,
  onBlur,
  value,
  labelTextAfter,
  lAClassName,
  refTar,
  disabled,
  onClickImgII,
}) => {
  return (
    <>
      <div
        className={`my-[.1rem] ${
          img && "flex items-center gap-2"
        } ${dClassName} ${
          (type === "checkbox" || labelTextAfter) && "flex gap-4 items-center"
        }`}
      >
        {labelText && <label className={`${lClassName}`}>{labelText}</label>}
        <input
          ref={refTar}
          type={type ? type : "text"}
          placeholder={placeholder}
          onChange={onChange}
          disabled={disabled && disabled}
          name={name}
          onBlur={onBlur}
          value={value}
          className={`bg-[#f8f9fb]  outline-none text-[12px] py-[.1rem] ${
            (type === "checkbox" || labelTextAfter) && "w-[1.5rem] h-[1.5rem] "
          }  ${className}`}
        />
        {labelTextAfter && (
          <label className={`${lAClassName}`}>{labelTextAfter}</label>
        )}

        {img && (
          <div onClick={onClickImgII} className="cursor-pointer ">
            <img src={img} alt="icon" />
          </div>
        )}
      </div>
    </>
  );
};

export default SearchInput;

//  <div
//         className={`my-[.1rem] ${
//           img && "flex items-center gap-2"
//         } ${dClassName} ${
//           (type === "checkbox" || labelTextAfter) && "flex gap-4 items-center"
//         }`}
//       >
//         {labelText && <label className={`${lClassName}`}>{labelText}</label>}
//         <input
//           ref={refTar}
//           type={type ? type : "text"}
//           placeholder={placeholder}
//           onChange={onChange}
//           disabled={disabled && disabled}
//           name={name}
//           onBlur={onBlur}
//           value={value}
//           className={`bg-[#f8f9fb]  outline-none text-[12px] py-[.1rem] ${
//             (type === "checkbox" || labelTextAfter) && "w-[1.5rem] h-[1.5rem] "
//           }  ${className}`}
//         />
//         {labelTextAfter && (
//           <label className={`${lAClassName}`}>{labelTextAfter}</label>
//         )}

//         {img && (
//           <div onCick={onClickImgII} className="cursor-pointer ">
//             <img src={img} alt="icon" />
//           </div>
//         )}
//       </div>
