import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
const ProductCard = ({ product, lang, dir }) => {
    const labels = {
        en: { addToCart: "Add to Cart", currency: "SAR" },
        ar: { addToCart: "إضافة للسلة", currency: "ر.س" },
        id: { addToCart: "Tambahkan ke Keranjang", currency: "SAR" },
        ur: { addToCart: "ٹوکری میں شامل کریں", currency: "ر.س" }
    };

    return (
        <div className='border bg-[#f5f5f5] p-4 min-h-[410px] rounded-lg shadow-sm hover:shadow-md transition'>
            <div className="bg-white !m-5 flex justify-center items-center h-[217px] rounded-lg overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain max-h-[180px] max-w-full"
                />
            </div>
            {/* <div className='absolute'>ahmed</div> */}
            <div className='flex flex-col '>
                <h1 className='text-nowrap whitespace-normal text-[#212529] transition cursor-pointer text-[1.2rem] font-bold line-clamp-2
            min-h-[3.1rem] transition !px-7  leading-[1.2] font-["El_Messiri",sans-serif]'>
                    <a href="">{product.name}</a>
                </h1>
                <p className='flex justify-center align-center text-[1.4rem] leading-normal font-["El_Messiri",sans-serif] !pb-3 '>
                    {product.price} {labels[lang]?.currency}
                </p>
                <div className='flex justify-center mt-2'>
                    <button className='flex items-center gap-2 bg-orange-400 text-white font-bold cursor-pointer !py-2 !px-4 rounded-lg hover:bg-orange-700 transition'>
                        <AddShoppingCartIcon className='ml-2' />
                        {labels[lang]?.addToCart}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard;
