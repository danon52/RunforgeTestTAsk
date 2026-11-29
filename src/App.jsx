import { useEffect, useState } from "react"
import { Link, Route, Routes } from "react-router"
import AIpage from "./AIpage"


export default function App() {


  const [data, setData] = useState([])
  const [status, setStatus] = useState("all")

  const visible =
    status === "all"
      ? data
      : data.filter((ai) => ai.status === status)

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
    <div className=" px-10  ">
      <Routes>
        <Route path="/" element={
          <>
            <div className="flex  rounded-2xl border-4 border-white ">
              <div className="w-56 shrink-0 border-r border-[#485566] p-4">
                <p className="text-3xl font-bold ">WorkSpace</p>
                <div className="text-xl py-3 mt-10 ">
                  <div>

                    <p>Project</p>
                  </div>
                  <div>
                    <hr />
                    <p className="mt-5">Devbosex</p>
                    <hr />
                  </div>
                  <div>

                    <p className="mt-5">Prevews</p>
                  </div>
                  <div>
                    <hr />
                    <p className="py-5">Snapshots</p>
                    <hr />
                  </div>
                  <div>
                    <p>Settings</p>
                  </div>
                </div>

              </div>
              <div className="flex-1 p-4">
                <div>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-2xl text-[#FCFAF9] mb-5 ">Project / Web-platform </p>
                    </div>
                    <div className="w-30 h-10 border border-white rounded-2xl bg-[#F7F6F4]
              transition duration-300 ease-in-out  hover:-translate-y-0.5">
                      <button className="px-10 text-xl py-1 text-black font-bold cursor-pointer
                ">Live</button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xl text-gray-400 mb-5 ">RECENT RUNS</p>
                  </div>
                </div>


                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="all">all</option>
                  <option value="queued">queued</option>
                  <option value="running">running</option>
                  <option value="succeeded">succeeded</option>
                  <option value="failed">failed</option>
                </select>

                <hr className="w-full" />
                <div className="grid grid-cols-4 gap-5 mt-5 ">
                  {visible.length > 0 ? (
                    visible.map((ai) => (
                      <Link to={`/runs/${ai.id}`} key={ai.id}>
                        <div className=" rounded-3xl p-5  w-70 h-40 border-2 border-[#061A33] transition duration-300 ease-in-out hover:bg-[#061A33] hover:-translate-y-0.5 hover:shadow-lg hover:text-white  ">
                          <p className="font-bold text-2xl">{ai.id}</p>
                          <div className="mt-4">
                            <p className="text-xl">{ai.name}</p>
                            <p className="text-xl">{ai.repository}</p>
                            <p className="text-xl">{ai.status}</p>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p>{data.length > 0 ? "Ничего не найдено" : "Ошибка загрузки данных"}</p>
                  )}
                </div>
              </div>
            </div>
          </>
        } />
        <Route path='/runs/:id' element={<AIpage />}>
        </Route>

      </Routes >

    </div >
  )
}
