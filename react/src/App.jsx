import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Bgimage from './company/bg.jsx'
import { Text, Text1 } from './company/text.jsx'
import Showuser from './company/card.jsx'
import Flut from './company/bgimg.jsx'
import Kharita from './company/kharita.jsx'
import Film from './company/film.jsx'
import img1 from './assets/Group 840.png'
import Bgimageoyon from './company/bgimg2.jsx'
import Showuser1 from './company/amir.jsx'
import { Oxir, Oxir1 } from './company/oxir.jsx'
import './App.css'

function App() {
  const data = [
    {
      id: 1,
      name: "01",
      hbolo: "IT проекты на стадии идеи",
      ppoyon: "Для стартапов, которые планируют привлечь международные инвестиции, протестировать спрос и запустить продукт"
    },
    {
      id: 2,
      name: "02",
      hbolo: "IT проекты на стадии идеи",
      ppoyon: "Для уже работающего технологического бизнес, позволим найти новые международне рынки сбыта, масштабировать бизнес"

    },
    {
      id: 3,
      name: "03",
      hbolo: "IT проекты на стадии идеи",
      ppoyon: "Для уже работающего технологического бизнес, позволим найти новые международне рынки сбыта, масштабировать бизнес"
    },

  ]

  const data1 = [
    {
      id: 1,
      name: "01",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    },
    {
      id: 2,
      name: "02",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    }, {
      id: 3,
      name: "03",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    }, {
      id: 4,
      name: "04",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    }, {
      id: 5,
      name: "05",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    }, {
      id: 6,
      name: "06",
      h1: "Документы по продукту",
      p: "Бизнес план, отчет по анализу рынка, маркетинговый план, unit экономика, список гипотез, проект MVP"
    },
  ]
  return (
    <>
      <Bgimage />
      <Text />
      <Text1 />
      <Showuser data={data} />
      <Flut />
      <Kharita />
      <Film />
      <div className='w-[80%] m-auto mt-[20px] mb-[30px]'>
        <img src={img1} alt="" />
      </div>
      <Bgimageoyon />
      <Showuser1 data1={data1} />
      <Oxir />
      <Oxir1 />
    </>
  )
}

export default App
