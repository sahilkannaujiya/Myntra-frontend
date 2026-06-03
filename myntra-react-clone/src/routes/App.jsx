import Header from "../component/Header";
import Footer from "../component/Footer";
import { Outlet } from "react-router-dom";
import FetchItems from "../component/FetchItems";
import { useSelector } from "react-redux";
import LoadingSpinner from "../component/LoadingSpinner";

function App() {
  const fetchStatus = useSelector(store => store.fetchStatus);

  return (
    <>
      <Header />
      <FetchItems></FetchItems>
      {fetchStatus.currentFetch ? <LoadingSpinner/> : <Outlet/>}
      <Footer />
    </>
  );
}

export default App;
