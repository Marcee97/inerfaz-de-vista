import { useEffect, useState } from "react";
import "../style/tablero.css";
export const Tablero = () => {
  const [getData, setGetData] = useState([]);

  const categoriaLabels = {
    gastos_fijos: { nombre: "Gastos Fijos", icono: "🏠" },
    comida_fuera: { nombre: "Comida afuera", icono: "🍔" },
    supermercado: { nombre: "Supermercado", icono: "🛒" },
    transporte: { nombre: "Transporte", icono: "🚗" },
    ocio: { nombre: "Ocio", icono: "🎉" },
    otros: { nombre: "Otros", icono: "📝" },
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
      <div className="tablero__header">
        <h1 className="tablero__title">Resumen</h1>
        <p className="tablero__total">
          Total {total.toLocaleString("es-AR")} $
        </p>
      </div>

      <div className="tablero__content">
        <div className="tablero__categories">
          {Object.entries(categorias).map(([categoria, totalCategoria]) => {
            const data = categoriaLabels[categoria];

            const porcentaje =
              total > 0 ? Math.round((totalCategoria / total) * 100) : 0;

            return (
              <div key={categoria} className="tablero__category">
                <div className="tablero__category-title">
                  <span className="tablero__category-icon">
                    {data?.icono} {data?.nombre}
                  </span>
                  <p className="tablero__category-percentage">{porcentaje}%</p>
                </div>

                <p className="tablero__category-amount">
                  ${totalCategoria.toLocaleString("es-AR")}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="tablero__history">
        <h2 className="tablero__history-title">Últimos registros</h2>

        <div className="tablero__history-content">
          <p>Acá iría el historial</p>
        </div>
      </div>
    </section>
  );
};
