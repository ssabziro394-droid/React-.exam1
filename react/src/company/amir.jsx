const Showuser1 = ({ data1 = [] }) => {
    return (
        <div className="flex flex-wrap justify-center gap-6 p-6 sm:p-10 bg-[#FCFCFC] min-h-screen font-sans">
            {data1.map((el, i) => {
                const isActive = el.name === '02';

                return (
                    <div 
                        key={i} 
                        className={`w-full sm:w-[48%] md:w-[30%] min-h-[280px] bg-white p-6 sm:p-9 rounded-[14px] shadow-sm transition-all duration-300 flex flex-col items-center text-center
                            ${isActive 
                                ? 'border-[3px] border-[#3FA9F5]' 
                                : 'border border-transparent hover:border-[#3FA9F5]/50'
                            }
                        `}
                    >
                        <h1 className="text-[60px] sm:text-[70px] md:text-[80px] font-bold text-[#A9C8DD] leading-none tracking-tight">
                            {el.name}
                        </h1>

                        <h3 className="mt-4 sm:mt-5 text-[16px] sm:text-[18px] md:text-[20px] font-extrabold text-[#1A1A1A] leading-tight">
                            {el.h1}
                        </h3>

                        <p className="mt-3 sm:mt-4 text-[13px] sm:text-[14px] md:text-[15px] text-[#666666] leading-relaxed">
                            {el.p}
                        </p>
                    </div>
                )
            })}
        </div>
    )
}

export default Showuser1;