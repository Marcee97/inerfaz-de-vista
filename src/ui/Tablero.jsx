import { useEffect, useState } from "react";
import "../style/tablero.css";
export const Tablero = () => {
  const [getData, setGetData] = useState([]);

  const categoriaLabels = {
    servicios_publicos: "Servicios Públicos",
    gastos_fijos: "Gastos Fijos",
    alquiler: "Alquiler",
    ingresos: "Ingresos",
    comida_fuera: "Comida afuera",
    supermercado: "Supermercado"
  };
  useEffect(() => {
    const getDatos = async () => {
      const result = await fetch("http://localhost:3000/gastos");
      const data = await result.json();
      console.log(data, "ñps restñy");
      setGetData(data);
    };
    getDatos();
  }, []);

  const total = getData.reduce((acc, item) => acc + item.precio, 0);

  
  const categorias = getData.reduce((acc, { categoria, precio }) => {
    acc[categoria] = (acc[categoria] || 0) + Number(precio);
    return acc;
  }, {});
  return (
    <section className="tablero">
      <div className="cabecera__tablero">
        <h1>Resumen</h1>
        <p className="tablero-cont-total">Total {total.toLocaleString('es-AR')} $</p>
      </div>
      <div className="tablero-cont">
        <div className="tablero__categorias">
          {Object.entries(categorias).map(([categoria, total]) => (
            <div key={categoria} className="categoria__id">
              <h3>{categoriaLabels[categoria] || categoria}</h3>
              <p>$ {total.toLocaleString('es-AR')}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="historial-de-gastos">
        <h2>Ultimos registros</h2>
        <div>
          <p>Aca iria el historial</p>
        </div>
      </div>
    </section>
  );
};
