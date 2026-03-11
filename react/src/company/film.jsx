import im1 from '../assets/Vector (2).png'
import im2 from '../assets/Vector (3).png'
import img3 from '../assets/3 (1).png'

const Film = () => {
    return (
        <div className="bg-gray-100 py-12">
            <div className="w-[90%] sm:w-[85%] md:w-[80%] m-auto text-center md:text-left">
                <h1 className="text-2xl sm:text-3xl md:text-4xl text-blue-500 font-bold">
                    Об акселераторе IT бизнеса
                </h1>
                <p className="pt-4 text-base sm:text-lg md:text-xl text-gray-700">
                    Программа акселератора расчитана на 8 недель интенсивного онлайн курса с вебинарами приглашенных
                    <br />
                    экспертов по международным рынкам, разборами ваших идей и проектов
                </p>
            </div>

            <div className="flex flex-col sm:flex-row w-[90%] sm:w-[85%] md:w-[80%] m-auto justify-between items-center mt-8 gap-6">
                <div className="flex flex-col items-center bg-white p-4 rounded shadow-md w-full sm:w-1/3">
                    <img src={img3} alt="Месяца обучения" className="mb-2 w-20 h-20" />
                    <p className="text-lg font-medium text-gray-800">Месяца обучения</p>
                </div>
                <div className="flex flex-col items-center bg-white p-4 rounded shadow-md w-full sm:w-1/3">
                    <img src={im1} alt="Приглашенные эксперты" className="mb-2 w-20 h-20" />
                    <p className="text-lg font-medium text-gray-800">Приглашенные эксперты</p>
                </div>
                <div className="flex flex-col items-center bg-white p-4 rounded shadow-md w-full sm:w-1/3">
                    <img src={im2} alt="Персональный менеджер" className="mb-2 w-20 h-20" />
                    <p className="text-lg font-medium text-gray-800">Персональный менеджер</p>
                </div>
            </div>
        </div>
    )
}

export default Film