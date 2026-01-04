import { useEffect, useState } from 'react';
import './App.css'
import { useProduct } from './Store/GetProduct';
import ProductCard from './components/ProductCard';
import Languages from './components/Languages';
function App() {
    const LANG_MAP = {
    en: { name: "English", locale: "en" },
    ar: { name: "العربية", locale: "ar" },
    id: { name: "Indonesia", locale: "id" },
    ur: { name: "اردو", locale: "ur" },
  };
  const { fetchProducts, products } = useProduct();
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang") || "en";

  const [selectedLang, setSelectedLang] = useState(
    LANG_MAP[urlLang] || LANG_MAP.en
  );
    const [dir, setDir] = useState(
    urlLang === "ar" || urlLang === "ur" ? "rtl" : "ltr"
  );
  useEffect(() => {
    fetchProducts(selectedLang?.locale);
  }, [selectedLang]);


  
  return (
    <div className="container mx-auto !px-24" dir={dir}>
      <div className="flex justify-between items-center !mt-3">
        <h1 className="text-xl font-bold">Product List</h1>
        <Languages
          selectedLang={selectedLang}
          setSelectedLang={setSelectedLang}
          setDir={setDir}
          className="cursor-pointer"
        />

      </div>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 !mt-10'>
        {products.map((product) => (
          <div key={product.id} className=''>
            <ProductCard product={product} lang={selectedLang?.locale || "en"} dir={dir} />
          </div>
        ))}
      </div>
    </div >
  );
}

export default App;
