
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
        <div className="p-10">
            <Link to="/"> назад</Link>

            {

                <div>
                    <p>{element.id}</p>
                    <p>{element.name}</p>
                    <p>{element.repository}</p>
                    <p>{element.branch}</p>
                    <p>{element.status}</p>
                    <p>{element.createdAt}</p>
                    <p>{element.durationSeconds}</p>
                    <p>{element.result}</p>
                    <p>{element.logs}</p>
                </div>


            }
        </div>
    )
}
