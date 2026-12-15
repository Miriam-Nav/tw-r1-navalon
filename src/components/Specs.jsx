// Recibe el array de especificaciones técnicas por props
export default function Specs({ especificaciones }) {
  return (
    <section id="especificaciones" className="mt-16">
      <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-6">
        Especificaciones técnicas
      </h2>

      {/* Tabla */}
      <div className="overflow-x-auto rounded border border-zinc-200 bg-white">
        <table className="w-full text-left border-collapse">
          <tbody className="divide-y divide-zinc-200">
            {especificaciones.map((spec) => (
              <tr
                key={spec.caracteristica}
                className="even:bg-zinc-50 hover:bg-orange-50/50 transition duration-150"
              >
                <th
                  scope="row"
                  className="py-3.5 px-4 sm:px-6 text-sm font-semibold text-zinc-800 w-1/3"
                >
                  {spec.caracteristica}
                </th>
                <td className="py-3.5 px-4 sm:px-6 text-sm text-zinc-600">
                  {spec.valor}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
