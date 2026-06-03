import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsAction } from "../store/itemSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector(store => store.fetchStatus);
  const dispatch = useDispatch();
  

  useEffect(() => {
    if(fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;
    dispatch(fetchStatusActions.markFetchStarted());

    fetch(`${import.meta.env.VITE_API_URL}/items`, {signal})
    .then((res) => res.json())
    .then(({items}) => {
      dispatch(fetchStatusActions.markFetchDone());
      dispatch(fetchStatusActions.markFetchFinished());
      dispatch(itemsAction.addInitialItems(items[0]));
    });

    return () => {
      controller.abort();
    };
  }, [fetchStatus]);
  
  return <>
   
  </>
}

export default FetchItems;