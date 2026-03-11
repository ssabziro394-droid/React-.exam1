import img from '../assets/Group776.png'

const Kharita = () => {
    return (
        <div className="w-[90%] sm:w-[85%] md:w-[80%] m-auto mt-12">
            <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl text-blue-600 text-center md:text-left font-bold">
                    С какими рынками мы работаем?
                </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6 justify-center sm:justify-between bg-gray-500 p-4 rounded">
                <h3 className="text-xl sm:text-2xl text-center sm:text-left">Ближний восток</h3>
                <h3 className="text-xl sm:text-2xl text-center sm:text-left">Азия</h3>
                <h3 className="text-xl sm:text-2xl text-center sm:text-left">Латинская Америка</h3>
                <h3 className="text-xl sm:text-2xl text-center sm:text-left">Африка</h3>
            </div>

            <div className="mt-6">
                <img src={img} alt="Map" className="w-full h-auto rounded" />
            </div>
        </div>
    )
}

export default Kharita