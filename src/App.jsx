import { useState } from "react";

function App() {
  const [contador, setContador] = useState(0);
  const [mensaje, setMensaje] = useState("");

  const incrementar = () => {
    setContador(contador + 1);
    setMensaje("Contador aumentado");
  };

  const decrementar = () => {
    if (contador > 0) {
      setContador(contador - 1);
      setMensaje("Contador disminuido");
    } else {
      setMensaje("El contador no puede ser menor que 0");
    }
  };

  const reiniciar = () => {
    setContador(0);
    setMensaje("Contador reiniciado");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center w-80">
        <h1 className="text-2xl font-bold mb-4">Contador</h1>

        <p className="text-5xl font-bold mb-6">{contador}</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={incrementar}
            className="bg-green-400 text-white py-2 rounded"
          >
            Incrementar
          </button>
           <button
            onClick={decrementar}
            className="bg-red-500 text-white py-2 rounded"
          >
            Decrementar
          </button>

          <button
            onClick={reiniciar}
            className="bg-blue-500 text-white py-2 rounded"
          >
            Reiniciar
          </button>

      
        </div>

        {mensaje && <p className="mt-4 text-sm text-gray-600">{mensaje}</p>}
      </div>
    </div>
  );
}

export default App;