export default function Navbar(){
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="logo" width={48} height={48} />
          <div className="text-lg font-semibold">La Pâtisserie</div>
        </div>
        <nav className="flex items-center gap-4">
          <a href="/" className="text-sm">خانه</a>
          <a href="/products" className="text-sm">محصولات</a>
          <a href="/about" className="text-sm">درباره ما</a>
        </nav>
      </div>
    </header>
  )
}
