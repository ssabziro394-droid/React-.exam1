import img from '../assets/Group 796.png';
import img2 from '../assets/Group 812.png';

const Bgimageoyon = () => {
    return (
        <div className="relative w-full overflow-hidden bg-[#2b85ff]">
            {/* Background Image */}
            <img
                src={img}
                className="absolute inset-0 w-full h-full object-cover opacity-30"
                alt="Background Pattern"
            />

            {/* Content Container */}
            <div className="relative z-10 container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-10">
                
                {/* Text Section */}
                <div className="text-white max-w-xl space-y-6 text-center md:text-left">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                        Попадите на радары <br /> инвесторов и партнеров
                    </h1>
                    <p className="text-blue-100 text-base sm:text-lg md:text-xl max-w-md mx-auto md:mx-0">
                        В результате прохождения обучения мы создадим профили вашей компании на всех международных скаутинговых площадках
                    </p>
                    <button className="bg-[#00b894] hover:bg-[#00a383] text-white font-bold py-3 px-6 sm:py-4 sm:px-8 rounded-lg text-base sm:text-lg transition-all duration-300 shadow-lg">
                        Записаться в акселератор
                    </button>
                </div>

                {/* Image Section */}
                <div className="w-full max-w-md">
                    <img 
                        src={img2} 
                        alt="Investor Platforms" 
                        className="w-full h-auto drop-shadow-2xl" 
                    />
                </div>

            </div>
        </div>
    )
}

export default Bgimageoyon;