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
    <div className="">
      <div>
        <p>Name</p>
      </div>
      <div>
        <p>Starus</p>
      </div>
      {data.length > 0 ? (
        data.map((ai, index) => (
          <div className="grid grid-cols-4 gap-4" key={index}>
            <div>
              <p className="text-xl">{ai.name}</p>
            </div>
            <div>
              <p>{ai.repository}</p>
            </div>

            <div className="">
              <p className="text-xs">{ai.status}</p>
            </div>
            <div>
              <p>{ai.createdAt}</p>
            </div>
          </div >
        ))
      ) : <p>Ошибка загрузки данных</p>
      }

    </div >
  )
}
