export default function ProductCard({product}:{product:any}){
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.short}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-bold">{product.price} تومان</div>
          <a href={`/products/${product.slug}`} className="text-sm underline">مشاهده</a>
        </div>
      </div>
    </div>
  )
}
