import React, { use } from 'react';
import PriceCard from '../PriceCard';

const Pricing = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    
    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3'>
            {
                pricingData.map(priceCard => <PriceCard priceCard={priceCard}></PriceCard>)
            }
            
        </div>
    );
};

export default Pricing;