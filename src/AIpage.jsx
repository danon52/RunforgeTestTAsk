
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

export default function AIpage() {
    const { id } = useParams()

    const [element, setElement] = useState([])
    useEffect(() => {
        async function GetAboutInfo() {
            const response = await fetch(`http://localhost:3001/runs/${id}`)
            const data = await response.json()
            setElement(data)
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
            {
                <div className=" mt-20 p-5  flex text-3xl w-auto h-auto border-3 border-[#061A33] rounded-2xl">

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
                        <p className="py-5">{element.status}</p>
                        <p>{element.createdAt}</p>
                        <p className="py-5">{element.durationSeconds}</p>
                        <p>{element.result}</p>
                        <p className="py-5">{element.logs}</p>

                    </div>

                </div>

            }
        </div>
    )
}
