import Product from "../component/Product";
import {useSelector} from "react-redux";
import Cerousal from "../component/Cerousal";

const Home = () => {
  const items = useSelector(store => store.items);

  return (
    <main>
      <Cerousal></Cerousal>
      <div className="items-container">
        {
        items.map(item => <Product key={item.id} item={item}/> )
        }
        
      </div>
    </main>
  );
};

export default Home;
