const ExpatraiteModal = ({toggleModal})=>{
    return(
        <>
        <div className="fixed top-0 w-full flex justify-center h-screen items-center  backdrop-blur-lg z-10">
        <div className="flex justify-center w-[50vw] h-[50vh] backdrop-blur-lg bg-[#fff] rounded-[8px] px-[1.5rem] py-[2.5rem]">
          <div
            className="absolute right-[1rem] top-[.5rem] bg-[#179676]  cursor-pointer ${btnClassName}`}
        onClick={onClick}] text-white rounded rounded-full px-[.5rem] cursor-pointer"
            onClick={toggleModal}
          >
            x
          </div>

          <div className="text-center w-full">
            {/* <h1 className="text-[1.2rem] font-bold">Expatriate Details</h1> */}
            
          </div>
        </div>
      </div>
        
        </>
    )
}

export default ExpatraiteModal;