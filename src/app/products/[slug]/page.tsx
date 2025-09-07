import products from '../../../../data/products.json';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((x:any)=> x.slug === params.slug);
  if(!p) return <div>محصول یافت نشد</div>;
  return (
    <article>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <img src={p.image} alt={p.name} className="w-full h-96 object-cover rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold">{p.name}</h1>
          <p className="mt-4 text-gray-700">{p.short}</p>
          <div className="mt-6 text-2xl font-bold">{p.price} تومان</div>
          <button className="mt-4 px-4 py-2 bg-amber-600 text-white rounded">افزودن به سبد</button>
        </div>
      </div>
    </article>
  )
}
