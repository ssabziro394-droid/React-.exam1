import img from '../assets/prik.png'
import img1 from '../assets/Group 841.png'

const Oxir = () => {
    return (
        <div className='w-[90%] lg:w-[80%] m-auto mt-8'>
            <h1 className='text-3xl md:text-4xl lg:text-5xl text-blue-600 mb-6 text-center lg:text-left'>Кто мы?</h1>
            <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
                {/* Тасвир */}
                <div className='w-full md:w-1/2 lg:w-1/2'>
                    <img src={img} alt="" className='w-full h-auto rounded-lg shadow-lg' />
                </div>
                {/* Матн */}
                <div className='w-full md:w-1/2 lg:w-1/2 text-base md:text-lg lg:text-xl'>
                    <p>
                        IINNOMA.VC - Международное аналитическое агентство по запуску IT бизнеса на локальных рынках регионов Азии, Ближнего Востока, Латинской Америки, Африки.
                    </p>
                    <p className='pt-2'>
                        Наша команда состоит из профессионалов своего дела и основной нашей целью является помощь IT компаниям получить необходимые знания и пакеты документов, чтобы успешно запустить свой продукт на международных рынках.
                    </p>
                </div>
            </div>
        </div>
    )
}

const Oxir1 = () => {
    return (
        <div className='w-[90%] lg:w-[80%] m-auto mt-8'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
                <div className='w-full md:w-1/2 lg:w-1/2'>
                    <img src={img1} alt="" className='w-full h-auto rounded-lg shadow-lg' />
                </div>
                <div className='w-full md:w-1/2 lg:w-1/2 text-base md:text-lg lg:text-xl'>
                    <p>
                        IINNOMA.VC - Международное аналитическое изнеса на локальных рынках регионов Азии, Ближнего Востока, Латинской Америки, Африки.
                    </p>
                    <p className='pt-2'>
                        Наша команда состоит из профессионалов своего дела и основной целью является помощь IT компаниям получить необходимые знания и пакеты документов, чтобы успешно запустить свой продукт на международных рынках.
                    </p>
                </div>
            </div>
        </div>
    )
}

export { Oxir, Oxir1 }