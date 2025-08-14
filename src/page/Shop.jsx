import { Box } from "@mui/material";
import ProductCard from "../components/cards/ProductCard";

// import { products } from "../static";

const Shop = () => {
  return (
    <Box>
      <ProductCard limit={12} />
    </Box>
  );
};

export default Shop;
