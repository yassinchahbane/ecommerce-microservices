import { getProducts } from "@/lib/api";
import { Product } from "@/types/product";

export default async function HomePage() {
  const products = await getProducts();

  return (
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-6">Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p: Product) => (
              <div key={p.id}
                   className="border rounded-lg p-4 hover:shadow-md transition">
                <h2 className="text-lg font-semibold">{p.name}</h2>
                <p className="text-gray-500 text-sm mt-1">{p.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold">${p.price}</span>
                  <span className="text-sm text-gray-400">{p.stock} in stock</span>
                </div>
              </div>
          ))}
        </div>
      </main>
  );
}