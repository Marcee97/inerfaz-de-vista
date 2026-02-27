import { useEffect, useState } from "react"

export const Tablero = () => {
const [getData, setGetData] = useState([])
    useEffect(()=> {
        const getDatos = async ()=> {
            const result = await fetch('http://localhost:3000/gastos')
            const data = await result.json()
            console.log(data, "ñps restñy")
            setGetData(data)
        }
        getDatos()
    }, [])

    const total = getData.reduce((acc, item) => acc + item.precio, 0)

const categorias = getData.reduce((acc, item) => {
    if(!acc[item.categoria]) {
        acc[item.categoria] = 0
    }
    acc[item.categoria] += Number(item.precio)
    return acc
}, {})
  return (
    <section className="tablero">
        <div className="tablero-cont">
            <p className="tablero-cont-total">Total {total} $</p>
            <div className="tablero__categorias">
                {Object.entries(categorias).map(([categoria, total]) => (
                    <p>{categoria}: {total}</p>
                ))}
            </div>
        </div>
    </section>
  )
}
