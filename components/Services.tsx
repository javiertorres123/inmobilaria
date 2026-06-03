export default function Services() {
  return (
    <section className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12">
          Nuestros servicios
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-4">
              Compra
            </h3>

            <p className="text-gray-600">
              Encontrá propiedades premium para vivir o invertir.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-4">
              Venta
            </h3>

            <p className="text-gray-600">
              Tasaciones profesionales y publicación destacada.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-4">
              Inversiones
            </h3>

            <p className="text-gray-600">
              Oportunidades inmobiliarias de alta rentabilidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}