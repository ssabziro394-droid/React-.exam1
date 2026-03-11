import bg from "../assets/bg.png";
import img1 from "../assets/logo.png";
import img2 from "../assets/Group 1323.png";
import img3 from "../assets/WhatsApp_white.png";

const Bgimage = () => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            <img
                src={bg}
                className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
                alt="Background"
            />

            <div className="relative z-10 text-white w-[90%] md:w-[85%] lg:w-[80%] m-auto h-full">

                <div className="flex items-center justify-between pt-4 md:pt-[20px]">
                    <div className="w-[100px] md:w-auto">
                        <img src={img1} alt="Logo" className="max-w-full" />
                    </div>

                    <div className="hidden lg:flex gap-[20px] font-medium">
                        <p className="cursor-pointer hover:text-green-400 transition">Продукция</p>
                        <p className="cursor-pointer hover:text-green-400 transition">Поставщикам</p>
                        <p className="cursor-pointer hover:text-green-400 transition">Вакансии</p>
                        <p className="cursor-pointer hover:text-green-400 transition">Новости</p>
                    </div>

                    <div>
                        <button className="px-4 py-2 md:w-[120px] md:h-[40px] bg-green-400 rounded-[10px] text-sm md:text-base font-bold text-black hover:bg-green-500 transition">
                            Войти
                        </button>
                    </div>
                </div>

                <div className="pt-[80px] md:pt-[120px] lg:pt-[150px]">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        Запустите
                    </h1>

                    <div className="bg-green-400 inline-block px-2 lg:w-auto max-w-full my-2">
                        <h1 className="text-3xl text-white md:text-5xl lg:text-6xl font-bold text-black">
                            технологический IT-бизнес
                        </h1>
                    </div>

                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        на международных рынках
                    </h1>

                    <p className="text-lg md:text-2xl lg:text-3xl pt-[20px] opacity-90 max-w-[600px]">
                        Открыт набор заявок на акселератор
                    </p>

                    <div className="mt-[40px]">
                        <button className="w-full sm:w-[300px] h-[60px] md:h-[80px] bg-blue-600 rounded-2xl text-lg md:text-xl font-bold hover:bg-blue-700 transition shadow-lg">
                            Связаться с нами
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default Bgimage;