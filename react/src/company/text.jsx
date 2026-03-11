import img from '../assets/klick.png'
import im1 from '../assets/rocket1.png'

const Text = () => {
    return (
        <div>
            <div className='w-full md:w-[80%] m-auto mt-[30px] text-center md:text-left'>
                <h1 className='text-3xl md:text-5xl font-bold'>Наши услуги</h1>
            </div>

            <div className='flex flex-col md:flex-row w-full md:w-[80%] m-auto mt-[30px] gap-5 items-center md:items-start'>
                <div className='flex-1 text-center md:text-left'>
                    <h1 className='text-xl md:text-2xl text-blue-600 mb-5'>Аналитические исследования</h1>
                    <p className='mb-3'>
                        Одним из наших ключевых направлений является анализ технологических трендов на международных рынках.
                    </p>
                    <p className='mb-3'>
                        Мы проводим анализ на основе публичных исследований McKinsey, BCG, PWC, Deloitte, Accenture, BCG, EY, Crunchbase,
                        Dealroom, F6S, PitchBook а также агрегируем и анализируем данные из открытых международных источников патенты,
                        медиа, научные публикации
                    </p>
                    <button className='w-full md:w-[280px] h-[60px] mt-3 bg-green-500 rounded-[20px] text-white'>
                        Узнать подробнее
                    </button>
                </div>

                <div className='flex-1 w-full md:w-[400px]'>
                    <img src={img} className='w-full' alt="" />
                </div>
            </div>
        </div>
    )
}

const Text1 = () => {
    return (
        <div className='flex justify-between flex-col md:flex-row w-full md:w-[80%] m-auto mt-[30px] gap-5 items-center md:items-start'>
            <div className='flex-1 w-full md:w-[400px]'>
                <img src={im1} className='w-full' alt="" />
            </div>

            <div className='flex-1 text-center md:text-left'>
                <h1 className='text-xl md:text-2xl text-blue-600 mb-5'>Онлайн акселератор для IT бизнеса</h1>
                <p className='mb-3'>
                    Онлайн программа аскелерации IT бизнеса позволит вашей команде открыть новые горизонты и возможности
                    для бизнеса на глобальных рынках. В результате программы вы получите возможность презентовать свой
                    проект для международных инвесторов и локальных партнеров
                </p>
                <button className='w-full md:w-[280px] h-[60px] mt-3 bg-green-500 rounded-[20px] text-white'>
                    Узнать подробнее
                </button>
            </div>
        </div>
    )
}

export { Text, Text1 }