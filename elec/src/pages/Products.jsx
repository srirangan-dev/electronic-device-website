import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Products.css'

export default function Products() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('All')
  const [sort, setSort] = useState('default')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const cat = searchParams.get('cat')
    const q = searchParams.get('q')
    if (cat) setActiveCategory(cat)
    if (q) setSearch(q)
  }, [searchParams])

  let filtered = products.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.brand.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  if (sort === 'price-low') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-high') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating)
  if (sort === 'discount') filtered = [...filtered].sort((a, b) =>
    (b.originalPrice - b.price) / b.originalPrice - (a.originalPrice - a.price) / a.originalPrice
  )

  return (
    <div className="products-page">
      <div className="container">
        <div className="products-header">
          <div>
            <h1>All Products</h1>
            <p>{filtered.length} products found</p>
          </div>
          <div className="products-controls">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="products-search"
            />
            <select value={sort} onChange={e => setSort(e.target.value)} className="sort-select">
              <option value="default">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>
        </div>

        <div className="category-pills">
          {categories.map(cat => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <i className="fas fa-search"></i>
            <h3>No products found</h3>
            <p>Try a different category or search term</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All') }} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="all-products-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}