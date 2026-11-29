import { useEffect, useState } from "react"


export default function App() {


  const [data, setData] = useState([])

  useEffect(() => {
    async function GetAI() {
      const response = await fetch('http://localhost:3001/runs')
      const getresp = await response.json()
      setData(getresp)
    }
    GetAI()
  }, [])
  console.log(data)

  return (
    <div className=" bg-[] text-white">

      <div>
        <h1 className="font-bold text-7xl p-10"> Собери dashboard <br /> Запусков AI-агентов </h1>
      </div>
      {/* parents DIV */}
      {/* сетка  */}
      <div className="flex w-full rounded-2xl border-4 border-white ">
        <div className="w-56 shrink-0 border-r border-[#485566] p-4">
          <p className="text-3xl font-bold ">WorkSpace</p>
        </div>

        <div className="flex-1 p-4">
          <div>
            <div className="flex justify-between">

              <div>
                <p className="text-2xl text-[#FCFAF9] mb-5 ">Project / Web-platform </p>
              </div>
              <div className="w-30 h-10 border border-white rounded-2xl bg-[#F7F6F4]">
                <p className="px-10 text-xl py-1 text-black font-bold  ">Live</p>
              </div>
            </div>

            <div>
              <p className="text-xl text-gray-400 mb-5 ">RECENT RUNS</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-2xl ml-40 font-bold">
            <p>Run</p>
            <p>repository</p>
            <p>Status</p>


          </div>
          <hr className="w-full" />

          {data.length > 0 ? (
            data.map((ai, index) => (
              <div className="grid grid-cols-3 gap-4 py-2 ml-40" key={ai.id ?? index}>
                <p className="text-xl">{ai.name}</p>
                <p className="text-xl">{ai.repository}</p>
                <p className="text-xl">{ai.status}</p>

              </div>
            ))
          ) : (
            <p>Ошибка загрузки данных</p>
          )}
        </div>
      </div>

    </div >
  )
}
