const SelectInput = ({
  name,
  className,
  lClassName,
  data,
  labelText,
  optionText,
  onChange,
  onBlur,
  onClick,
  value,
  dataClu,
  cluster,
  location,
  disabled,
}) => {
  return (
    <>
      <div className={`w-full mt-[1rem] `}>
        <label className={`text-[#777] ${lClassName}`}>{labelText}</label>
        <select
          value={value}
          name={name}
          className={`w-full outline-none px-[0.5px] py-[.5rem] mt-[.5rem] ${className}`}
          onChange={onChange}
          onBlur={onBlur}
          onClick={onClick}
          disabled={disabled}
        >
          <option value="" className="text-[14px] text-[#777]">
            {optionText}
          </option>
          {data &&
            data.map((eachData, i) => {
              return (
                <option key={i} value={eachData.value}>
                  {eachData.name}
                </option>
              );
            })}
          {cluster &&
            dataClu &&
            dataClu.map((eachData, i) => {
              return (
                <option
                  key={i}
                  value={location ? eachData.location : eachData.cluster_id}
                >
                  {location ? eachData.location : eachData.cluster_name}
                </option>
              );
            })}
        </select>
      </div>
    </>
  );
};

export default SelectInput;
