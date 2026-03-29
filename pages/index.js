import Head from 'next/head'

export async function getServerSideProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products')

    if (!res.ok) {
      throw new Error('Failed to fetch')
    }

    const products = await res.json()

    return {
      props: { products },
    }
  } catch (error) {
    console.error("API Error:", error)

    return {
      props: {
        products: [
          {
            id: 1,
            title: "Demo Product",
            price: 99,
            image: "https://via.placeholder.com/150"
          }
        ]
      },
    }
  }
}

export default function Home({ products }) {
  return (
    <>
      <Head>
        <title>Product Listing Page</title>
        <meta name="description" content="Browse products with filters" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList"
            })
          }}
        />
      </Head>

      <header className="header">
        <h1>Products</h1>
      </header>

      <main className="container">
        <aside className="filters">
          <h2>Filters</h2>
          <p>Category, Price (static UI)</p>
        </aside>

       <section className="grid">
  {!products || products.length === 0 ? (
    <p>No products found</p>
  ) : (
    products.map((p) => (
      <div key={p.id} className="card">
        <img src={p.image} alt={p.title} />
        <h3>{p.title}</h3>
        <p>${p.price?.toFixed(2)}</p>
      </div>
    ))
  )}
</section>
      </main>

      <footer className="footer">
        <p>© 2026 PLP Demo</p>
      </footer>
    </>
  )
}