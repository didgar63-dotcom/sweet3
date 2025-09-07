import products from '../../data/products.json';
import ProductCard from '../components/ProductCard';

export default function Home(){
  return (
    <section>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold">La Pâtisserie — فروشگاه آنلاین کیک و شیرینی خانگی</h1>
        <p className="mt-2 text-gray-600">لاکچری، دست‌ساز و ارسال سریع در تهران</p>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">پیشنهادهای ویژه</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p:any)=> <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  )
}
