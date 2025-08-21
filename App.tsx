'use client'

import { useState, useMemo } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProductFilters, FilterOptions } from './components/ProductFilters'
import { ProductCard, Product } from './components/ProductCard'
import { Cart, CartItem } from './components/Cart'
import { Footer } from './components/Footer'
import { toast } from 'sonner@2.0.3'

// Mock data for products
const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Nike Mercurial Vapor 15 Elite FG',
    brand: 'Nike',
    price: 899.99,
    originalPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1612387604874-e75a5820637a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWtlJTIwc29jY2VyJTIwY2xlYXRzfGVufDF8fHx8MTc1NTczODgwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    reviewCount: 245,
    sizes: ['39', '40', '41', '42', '43', '44'],
    isNew: true,
    isOnSale: true
  },
  {
    id: 2,
    name: 'Adidas X Speedflow.1 FG',
    brand: 'Adidas',
    price: 749.99,
    originalPrice: 999.99,
    image: 'https://images.unsplash.com/photo-1684355414454-ed132f6c41cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZGlkYXMlMjBmb290YmFsbCUyMGJvb3RzfGVufDF8fHx8MTc1NTczODgwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    reviewCount: 189,
    sizes: ['38', '39', '40', '41', '42', '43', '44', '45'],
    isOnSale: true
  },
  {
    id: 3,
    name: 'Puma Future Z 1.1 FG/AG',
    brand: 'Puma',
    price: 649.99,
    image: 'https://images.unsplash.com/photo-1612387050635-f1f1ae387e64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBjbGVhdHMlMjBmb290YmFsbCUyMGJvb3RzfGVufDF8fHx8MTc1NTczNTk1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.5,
    reviewCount: 156,
    sizes: ['39', '40', '41', '42', '43'],
    isNew: true
  },
  {
    id: 4,
    name: 'Nike Phantom GT2 Elite FG',
    brand: 'Nike',
    price: 799.99,
    originalPrice: 1099.99,
    image: 'https://images.unsplash.com/photo-1612387604874-e75a5820637a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWtlJTIwc29jY2VyJTIwY2xlYXRzfGVufDF8fHx8MTc1NTczODgwOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    reviewCount: 298,
    sizes: ['37', '38', '39', '40', '41', '42', '43', '44'],
    isOnSale: true
  },
  {
    id: 5,
    name: 'Adidas Copa Sense.1 FG',
    brand: 'Adidas',
    price: 549.99,
    image: 'https://images.unsplash.com/photo-1684355414454-ed132f6c41cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZGlkYXMlMjBmb290YmFsbCUyMGJvb3RzfGVufDF8fHx8MTc1NTczODgwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.4,
    reviewCount: 134,
    sizes: ['39', '40', '41', '42', '43', '44']
  },
  {
    id: 6,
    name: 'Mizuno Morelia Neo III Elite',
    brand: 'Mizuno',
    price: 699.99,
    image: 'https://images.unsplash.com/photo-1612387050635-f1f1ae387e64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBjbGVhdHMlMjBmb290YmFsbCUyMGJvb3RzfGVufDF8fHx8MTc1NTczNTk1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    reviewCount: 87,
    sizes: ['38', '39', '40', '41', '42', '43'],
    isNew: true
  }
]

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [filters, setFilters] = useState<FilterOptions>({
    brand: 'Todas',
    priceRange: 'Todos os preços',
    size: 'Todos os tamanhos',
    sortBy: 'Relevância'
  })

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = mockProducts

    // Filter by brand
    if (filters.brand !== 'Todas') {
      filtered = filtered.filter(product => product.brand === filters.brand)
    }

    // Filter by price range
    if (filters.priceRange !== 'Todos os preços') {
      filtered = filtered.filter(product => {
        switch (filters.priceRange) {
          case 'Até R$ 200':
            return product.price <= 200
          case 'R$ 200 - R$ 400':
            return product.price > 200 && product.price <= 400
          case 'R$ 400 - R$ 600':
            return product.price > 400 && product.price <= 600
          case 'Acima de R$ 600':
            return product.price > 600
          default:
            return true
        }
      })
    }

    // Filter by size
    if (filters.size !== 'Todos os tamanhos') {
      filtered = filtered.filter(product => product.sizes.includes(filters.size))
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'Menor preço':
          return a.price - b.price
        case 'Maior preço':
          return b.price - a.price
        case 'Avaliação':
          return b.rating - a.rating
        case 'Mais vendidos':
          return b.reviewCount - a.reviewCount
        default:
          return 0
      }
    })

    return filtered
  }, [filters])

  const handleAddToCart = (product: Product, size: string) => {
    const existingItem = cartItems.find(item => item.id === product.id && item.size === size)
    
    if (existingItem) {
      setCartItems(items =>
        items.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        quantity: 1
      }
      setCartItems(items => [...items, newItem])
    }
    
    toast.success(`${product.name} (${size}) adicionado ao carrinho!`)
  }

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      setCartItems(items => items.filter(item => item.id !== id))
    } else {
      setCartItems(items =>
        items.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      )
    }
  }

  const handleRemoveItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id))
    toast.success('Item removido do carrinho!')
  }

  const handleClearFilters = () => {
    setFilters({
      brand: 'Todas',
      priceRange: 'Todos os preços',
      size: 'Todos os tamanhos',
      sortBy: 'Relevância'
    })
  }

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemsCount={cartItemsCount} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <Hero />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section id="products" className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">Nossas Chuteiras</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Descubra a coleção completa de chuteiras das melhores marcas do mundo. 
              Performance, conforto e estilo para todos os jogadores.
            </p>
          </div>

          <ProductFilters
            filters={filters}
            onFilterChange={setFilters}
            onClearFilters={handleClearFilters}
            productCount={filteredProducts.length}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Nenhum produto encontrado com os filtros selecionados.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
      
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  )
}