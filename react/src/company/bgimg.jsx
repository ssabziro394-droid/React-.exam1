import imgbg from '../assets/Group757.png'

const Flut = () => {
    return (
        <div className="relative h-screen">
            <img
                src={imgbg}
                className="absolute inset-0 w-full h-full object-cover"
                alt="Background"
            />
            <div className="absolute inset-0 bg-black opacity-50"></div>

            <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
                <h1 className= "text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-snug bg-green-300 bg-opacity-60 p-4 rounded max-w-7xl">
                    Научитесь исследовать иностранные рынки <br />
                    и откройте новые возможности для своего бизнеса
                </h1>
                <p className="mt-4 text-white text-base sm:text-lg md:text-xl max-w-2xl">
                    Наша команда поможет вам изучить рынки Ближнего Востока, Азии, Латинской Америки и Африки
                </p>
                <button className="mt-6 px-6 py-3 bg-green-600 text-white font-semibold rounded hover:bg-blue-700 transition">
                    Узнать больше
                </button>
            </div>
        </div>
    )
}

export default Flut