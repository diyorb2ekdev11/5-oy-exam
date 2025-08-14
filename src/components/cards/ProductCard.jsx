import { Box, colors, Grid, Typography } from '@mui/material';
import { products } from '../../static/index';
import star from "../../assets/icons/Star.svg"
import { Link } from 'react-router-dom';


const ProductCard = ({ limit = products.length }) => {
    const cardStyle = {
        textAlign: 'center',
        p: 2,
        border: '1px solid #eee',
        borderRadius: 2,
        height: '100%',
    };

    return (
        <Box sx={{ p: 2 }}>
            <Grid container spacing={3} sx={{ mb: "50px" }}>
                {products.slice(0, limit).map((p) => (
                    <Grid item
                        size={{ xs: 6, md: 4, xl: 3 }}
                        key={p.id}
                        mt={"30px"}
                    >
                        <Link to={`/shop/${p.id}`}>
                            <Box sx={cardStyle}>
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    style={{
                                        width: '100%',
                                        height: '483px',
                                        objectFit: 'cover',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Typography sx={{ my: 1, textAlign: "start", fontSize: "20px", fontWeight: "bold", color:"lightblue.main" }}>
                                    {p.name}
                                </Typography>
                                <hr />
                                <Typography
                                    sx={{ display: "flex", gap: "20px" }}
                                >
                                    <Box sx={{ color: "lightblack", textDecoration: "line-through", fontSize: "15px", color:"lightblack.main" }}>
                                        ${p.discount}
                                    </Box>
                                    <Box sx={{ fontWeight: 'bold', color:"lightblue.main", fontSize:"18px" ,fontStyle:"oblique" }}>
                                        ${p.price}
                                    </Box>
                                    <img src={star} alt="icon" />
                                </Typography>
                            </Box></Link>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default ProductCard;
