import { useContext } from "react";
import { ItemContext } from "../context/ItemContext";

const useItems = () => useContext(ItemContext);

export default useItems;
