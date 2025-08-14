import { useParams } from 'react-router-dom';
import { Box, Typography, Grid } from '@mui/material';
import { products } from '../static';
import ProductCard from '../components/cards/ProductCard';


const ShopSingle = () => {
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));

    if (!product) return <Typography>Product not found</Typography>;

    return (
        <Box sx={{ p: 4 }}>
            <Grid container spacing={4}>
                <Grid item xs={6}>
                    <img src={product.image} alt={product.name} style={{ width: '100%' }} />
                </Grid>
                <Grid item xs={6}>
                    <Typography variant="h2">{product.name}</Typography>
                    <Typography>${product.price}</Typography>
                    <Typography>Quantity: 1</Typography>
                    <Typography>Product Description: Welcome to organic...</Typography>
                </Grid>
            </Grid>
            <Box>
                <Typography>Product Description: Welcome to organic...</Typography>
                <ProductCard limit={4} />
            </Box>
        </Box>
    );
};

export default ShopSingle;