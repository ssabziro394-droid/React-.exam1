

const Showuser = ({ data }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data.map((el) => {
        return (
          <div
            key={el.id}
            className="shadow-lg rounded-2xl p-6 text-center bg-white"
          >
            <h1 className="text-3xl text-blue-400 font-bold mb-3">
              {el.name}
            </h1>

            <h2 className="text-xl pb-4">{el.hbolo}</h2>

            <p className="text-gray-600">{el.ppoyon}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Showuser