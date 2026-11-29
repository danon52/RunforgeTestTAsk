
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

export default function AIpage() {
    const { id } = useParams()

    const [element, setElement] = useState([])
    const [notFound, setNotfound] = useState(false)

    useEffect(() => {
        async function GetAboutInfo() {
            const response = await fetch(`/api/runs/${id}`)
            if (!response.ok) {
                setNotfound(true)
            } else {
                const data = await response.json()
                setElement(data)
                setNotfound(false)
            }

        }
        GetAboutInfo()
    }, [id])

    console.log(element)

    return (
        <div className="p-4 md:p-10 ">
            <Link to="/">
                <button className="w-30 rounded-2xl  h-10 border-2 px-6 font-bold text-xl border-black  transition duration-300 ease-in-out hover:bg-[#061A33] hover:-translate-y-0.5 hover:shadow-lg hover:text-white ">
                    назад
                </button>
            </Link>
            {notFound ? (
                <p className=" text-3xl md:text-7xl font-bold flex justify-center">Запуск не найден </p>
            ) :
                <div className="mt-10 md:mt-20 p-5 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-x-20 gap-y-2 md:gap-y-4 items-start text-xl md:text-3xl w-auto h-auto border-3 border-[#061A33] rounded-2xl overflow-x-auto">
                    <p>Id</p>
                    <p>{element.id}</p>
                    <p>name</p>
                    <p>{element.name}</p>
                    <p>repository</p>
                    <p>{element.repository}</p>
                    <p>branch</p>
                    <p>{element.branch}</p>
                    <p>status</p>
                    <div className="flex items-center">
                        <p className="text-2xl">{element.status}</p>
                        <div
                            className={
                                "ml-5 w-5 h-5 rounded-full " +
                                (element.status === "succeeded" ? "bg-green-400" :
                                    element.status === "failed" ? "bg-red-400" :
                                        element.status === "running" ? "bg-blue-400" :
                                            "bg-gray-500")
                            }
                        ></div>
                    </div>
                    <p>createdAt</p>
                    <p>{element.createdAt}</p>
                    <p>durationSeconds</p>
                    <p>{element.durationSeconds}</p>
                    <p>result</p>
                    <p>{element.result}</p>
                    <p>logs</p>
                    <div>
                        {element.logs && element.logs.map((line, i) => (
                            <p className="py-1" key={i}>{line}</p>
                        ))}
                    </div>
                </div>

            }
        </div >
    )
}
