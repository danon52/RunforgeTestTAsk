import { useEffect, useState } from "react"


export default function App() {


  const [data, setData] = useState([])

  useEffect(() => {
    async function GetAI() {
      const response = await fetch('http://localhost:3001/posts')
      const getresp = await response.json()
      setData(getresp)
    }
    GetAI()
  }, [])
  console.log(data)

  return (
    <div>

    </div>
  )
}
