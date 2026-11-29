import { useEffect, useState } from "react"
import { Link, Route, Routes } from "react-router"
import AIpage from "./Startedpage"
import { Skeleton } from "@/components/ui/skeleton"


export default function App() {


  const [data, setData] = useState([])
  const [status, setStatus] = useState("all")
  const [loading, setLoading] = useState(true)

  const [query, setQuery] = useState('')
  const visible = data
    .filter((ai) => status === "all" || ai.status === status)
    .filter((ai) => ai.name.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    async function GetAgent() {
      try {
        const response = await fetch('/api/runs')
        const getresp = await response.json()
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setData(getresp)
      } finally {
        setLoading(false)
      }
    }
    GetAgent()
  }, [])

  return (
    <div className=" px-4 md:px-10  ">
      <Routes>
        <Route path="/" element={
          <>
            <div className="flex flex-col md:flex-row rounded-2xl border-4 border-white ">
              <div className="hidden md:block w-56 shrink-0 border-r border-[#485566] p-4">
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
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    <div>
                      <p className="text-2xl text-gray-400 mb-5 ">Project / Web-platform </p>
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

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="all">all</option>
                    <option value="queued">queued</option>
                    <option value="running">running</option>
                    <option value="succeeded">succeeded</option>
                    <option value="failed">failed</option>
                  </select>
                  <input
                    className="w-full sm:w-64"
                    type="text"
                    value={query}
                    placeholder="поиск по названию"
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <hr className="w-full" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5 ">
                  {loading ? (
                    Array.from({ length: 8 }).map((_, index) => (
                      <div
                        key={index}
                        className="rounded-3xl p-5 w-full h-40 border-2 border-[#061A33] flex flex-col gap-2"
                      >
                        <Skeleton className="h-8 w-32" />
                        <div className="mt-4 flex flex-col gap-2">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-3/4" />
                        </div>
                      </div>
                    ))
                  ) : visible.length > 0 ? (
                    visible.map((ai) => (
                      <Link to={`/runs/${ai.id}`} key={ai.id}>
                        <div className=" rounded-3xl p-5 w-full h-40 border-2 border-[#061A33] transition duration-300 ease-in-out hover:bg-[#061A33] hover:-translate-y-0.5 hover:shadow-lg hover:text-white  ">
                          <p className="font-bold text-2xl">{ai.id}</p>
                          <div className="mt-4">
                            <p className="text-xl">{ai.name}</p>
                            <p className="text-xl">{ai.repository}</p>
                            <div className="flex items-center">
                              <p className="text-xl">{ai.status}</p>
                              <div
                                className={
                                  "ml-5 w-5 h-5 rounded-full " +
                                  (ai.status === "succeeded" ? "bg-green-400" :
                                    ai.status === "failed" ? "bg-red-400" :
                                      ai.status === "running" ? "bg-blue-400" :
                                        "bg-gray-500")
                                }
                              ></div>
                            </div>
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
