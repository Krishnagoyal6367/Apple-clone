import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faApple } from '@fortawesome/free-brands-svg-icons'
import { faMagnifyingGlass, faBagShopping } from '@fortawesome/free-solid-svg-icons'

const Apple = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gray-230 min-h-12 px-4 py-3 flex flex-wrap items-center justify-center gap-4 md:gap-8">
        <FontAwesomeIcon icon={faApple} className="text-black text-xl" />

        <div className="text-black text-sm md:text-base">Store</div>
        <div className="text-black text-sm md:text-base">Mac</div>
        <div className="text-black text-sm md:text-base">iPad</div>
        <div className="text-black text-sm md:text-base">iPhone</div>
        <div className="text-black text-sm md:text-base">AirPods</div>
        <div className="text-black text-sm md:text-base">Watch</div>
        <div className="text-black text-sm md:text-base">TV & Home</div>
        <div className="text-black text-sm md:text-base">Entertainment</div>
        <div className="text-black text-sm md:text-base">Accessories</div>
        <div className="text-black text-sm md:text-base">Support</div>

        <div className="flex items-center gap-4">
          <FontAwesomeIcon
            icon={faMagnifyingGlass}
            className="text-black"
          />
          <FontAwesomeIcon
            icon={faBagShopping}
            className="text-black"
          />
        </div>
      </nav>



      {/* Promoting line */}
      <div className="bg-blue-50 py-4 px-4 text-center text-sm md:text-lg">
        Get up to 6 months of No Cost EMI* plus up to ₹10,000 instant cashback‡
        on selected products with eligible cards.
        <span className="font-bold text-blue-600 cursor-pointer ml-2">
          Shop Now
        </span>
      </div>



       <section className="relative flex item-center justify-center bg-gray-100">
            <div className="min-h-125 md:min-h-162.5 w-500 flex flex-col items-center justify-center text-center px-4 bg-[url('https://www.apple.com/v/home/images/iphone-family/a/hero_iphone_family__be5jkzxszb1e_large.jpg')] bg-cover bg-center w-sc">
            <div className="mt-10 size-full">
                <div className="grid grid-cols-1  gap-3 justify-items-center">
                    <h1 className="text-5xl font-bold">iPhone</h1>
                    <h3 className="text-2xl font-medium">Meet the latest iphone line-up</h3>
                    <div className="flex gap-4">
                        <button type="button" className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointer">Learn more</button>
                        <button type="button" className="text-blue-600 bg-white hover:bg-blue-500 hover:text-white border-blue-500 border-2 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointer">Shop iphone</button>
                    </div>
                </div>
            </div></div>
        </section>

      <section className="relative flex item-center justify-center bg-blue-100 m-2">
            <div className="min-h-125 md:min-h-162.5 w-500 flex flex-col items-center justify-center text-center px-4 bg-[url('https://www.apple.com/v/home/images/macbook-air-m5/a/hero_macbook_air_m5__eb1idggd120y_large.jpg')] bg-cover bg-center w-sc">
            <div className="mt-10 size-full">
                <div className="grid grid-cols-1  gap-3 justify-items-center">
                    <h1 className="text-5xl font-bold">MACBOOK</h1>
                    <h3 className="text-2xl font-medium">Meet the latest macbook line-up</h3>
                    <div className="flex gap-4">
                        <button type="button" className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointer">Learn more</button>
                        <button type="button" className="text-blue-600 bg-white hover:bg-blue-500 hover:text-white border-blue-500 border-2 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointer">Shop iphone</button>
                    </div>
                </div>
            </div></div>
        </section>



        <div className="px-4 md:px-8 py-12">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

    {/* image 1 */}
    <div
      className="bg-[url('https://www.apple.com/v/home/images/wwdc26-announce/a/promo_wwdc26_announce_c__e7p9rd0lwhaq_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      <h3 className="text-2xl font-bold mb-2">Discover everything announced at the evenet</h3>
      <span className="mb-4 text-blue-500">watch the keynote or our us site </span>
    </div>

    {/* image 2 */}
    <div
      className="bg-[url('https://www.apple.com/in/home/built/images/mac-for-students/promo/promo_college_students__bxqdcoxgjzw2_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      <h3 className="text-2xl font-bold mb-2">Mac for Students</h3>
      <p className="mb-4">No metter what you do, ace it with mac</p>
      <button className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointe">
        learn more
      </button>
    </div>

    {/* image 3 */}
    <div
      className="bg-[url('https://www.apple.com/v/home/images/macbook-pro/a/promo_macbook_pro__c9td9w1mc8ia_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      
       <h3 className="text-2xl font-bold mb-2">MacBook Pro</h3>
      <p className="mb-4"> Now with M5, M5 pro and M5 Max</p>
       <button type="button" className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointe">Learn more</button>
        <button type="button" className="text-blue-600 bg-white hover:bg-blue-500 hover:text-white border-blue-500 border-2 shadow-xs font-medium leading-5 rounded-5 text-lg px-8 py-3 cursor-pointer">Shop iphone</button>
    </div>

    {/* image 4 */}
    <div
      className="bg-[url('https://www.apple.com/in/home/built/images/apple-watch-series-11/promo/promo_apple_watch_series_11__b63hxviqvonm_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      <h3 className="text-2xl font-bold mb-2 text-black text-align-center justify-content">WATCH SERIES 11</h3>
      <p className="mb-4 text-black">the ultimate watch for health and fitness</p>
      <button className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointer">
        learn more
      </button>
    </div>

    {/* image 5 */}
    <div
      className="bg-[url('https://www.apple.com/v/home/images/airpods-pro-3/a/promo_airpods_pro_3__e4755qofhnyq_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      <h3 className="text-2xl font-bold mb-2 text-black">Airpords pro 3</h3>
      <p className="mb-4 text-black">Best for saund qulity</p>
      <button className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointe">
        learn more
      </button>
    </div> 

    {/* image 6 */}
    <div
      className="bg-[url('https://www.apple.com/v/home/images/iphone-tradein/a/promo_iphone_tradein__e4hrjxmgmf0i_large.jpg')]
      bg-cover bg-center h-80 p-6 rounded-lg text-center hover:shadow-lg transition text-white flex flex-col justify-end"
    >
      <h3 className="text-2xl font-bold mb-2 text-black">trade in </h3>
      <p className="mb-4 text-black">Upgrade and save easy</p>
      <button className="text-white bg-blue-500 border border-transparent hover:bg-blue-500 shadow-xs font-medium leading-5 rounded-full text-lg px-8 py-3 cursor-pointe">
        learn more
      </button>
    </div> 

  </div>
</div>
        
     {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-8 px-4 text-center">
        <p className="mb-2">© 2026 Apple India. All rights reserved.</p>
        <p className="text-sm">
          *Terms and conditions apply. †Subject to availability. ‡Cashback
          offer valid with select cards.
        </p>
      </footer>
    </div>
  )
}

export default Apple