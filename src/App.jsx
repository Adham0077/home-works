import { ProductCard } from "./components/product-card.jsx";
import { AudioCard } from "./components/audio-card.jsx";
import products from "./data/products.js";
import audios from "./data/audios.js";

function App() {

  return (
    <>
    <main>
      <section className="my-[64px]">
        <div className="container">
           <h1 className="mb-[32px] font-semibold text-3xl">Янги қўшилганлар</h1>
           <div className="display: flex gap-[24px]">
            {products.map((item) => (
              <ProductCard key={item.id} {...item} />
            ))}
           </div>
        </div>
      </section>

      <section>
        <div className="container">
           <h1 className="mb-[32px] font-semibold text-3xl">Аудио китоблар</h1>
           <div className="display: flex gap-[24px]">
            {audios.map((item) => (
              <AudioCard key={item.id} {...item} />
            ))}
           </div>
        </div>
      </section>
    </main>
    </>
  )
}

export default App
