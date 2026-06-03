import React from 'react';
import BagSummary from '../component/BagSummary';
import BagItems from '../component/BagItems';
import {useSelector} from "react-redux";

export default function Bag() {

  const bagItems = useSelector(store => store.bag);
  const items = useSelector(store => store.items);
  const finalItem = items.filter((item) => {
    const itemIndex = bagItems.indexOf(item.id);
    return itemIndex >= 0;
  });
 
  return (
     <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {finalItem.map(item => <BagItems key={item.id} item={item}></BagItems>)}
        </div>
       <BagSummary/>
      </div>
    </main>
  )
}
