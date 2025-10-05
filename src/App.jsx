
import { Suspense } from 'react'
import './App.css'
import NavBar from './assets/Components/NavBar/NavBar'
import Pricing from './assets/Components/NavBar/Pricing'


const pricingPromise = fetch("pricingData.json")
 .then(res => res.json())

function App() {
 

  return (
    <>

          <header>
               <NavBar></NavBar>
          </header>
          <main>
               <Suspense fallback={<span className="loading loading-spinner loading-xl text-success"></span>}>
                    <Pricing pricingPromise={pricingPromise}></Pricing>
               </Suspense>
          </main>
      
    </>
  )
}

export default App
