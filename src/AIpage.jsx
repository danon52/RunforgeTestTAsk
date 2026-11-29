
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
        <div className="p-10 ">
            <Link to="/">
                <button className="w-30 rounded-2xl  h-10 border-2 px-6 font-bold text-xl border-black  transition duration-300 ease-in-out hover:bg-[#061A33] hover:-translate-y-0.5 hover:shadow-lg hover:text-white ">
                    назад
                </button>
            </Link>
            {notFound ? (
                <p className=" text-7xl font-bold flex justify-center">Запуск не найден </p>
            ) :
                < div className=" mt-20 p-5  flex text-3xl w-auto h-auto border-3 border-[#061A33] rounded-2xl">

                    <div className="" >
                        <p className="py-4">Id</p>
                        <p>name</p>
                        <p className="py-4">repository</p>
                        <p className="py-4">branch</p>
                        <p>status</p>
                        <p className="py-4">createdAt</p>
                        <p>durationSeconds</p>
                        <p className="py-4">result</p>
                        <p>logs</p>
                    </div>
                    <div className="ml-20 ">
                        <p>{element.id}</p>
                        <p className="py-5">{element.name}</p>
                        <p>{element.repository}</p>
                        <p>{element.branch}</p>
                        <div className="flex items-center">
                            <p className="text-xl">{element.status}</p>
                            <div
                                className={
                                    "ml-5 w-5 h-5 rounded-full " +
                                    (element.status === "succeeded" ? "bg-green-400" :
                                        element.status === "failed" ? "bg-red-400" :
                                            element.status === "running" ? "bg-blue-400" :
                                                "bg-gray-500")
                                }
                            ></div>
                        </div>                        <p>{element.createdAt}</p>
                        <p className="py-5">{element.durationSeconds}</p>
                        <p>{element.result}</p>
                        {element.logs && element.logs.map((line, i) => (
                            <p className="py-1" key={i}>{line}</p>
                        ))}

                    </div>

                </div>

            }
        </div >
    )
}
