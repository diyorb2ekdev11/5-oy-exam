import { useState } from 'react';
import { AppBar, Toolbar, Typography, Tabs, Tab, Box, TextField } from '@mui/material';
import { Link } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import logo from "../../assets/images/Logo.png";

const Header = () => {
    const [search, setSearch] = useState('');

    return (
        <AppBar style={{ height: 100, display: "flex", justifyContent: "center" }} position="static" color="background">
            <Toolbar>
                <Typography
                    variant="h6"
                    component={Link}
                    to="/"
                    sx={{
                        flexGrow: 1,
                        display: 'flex',
                        alignItems: 'center',
                        textDecoration: 'none',
                        color: 'inherit'
                    }}
                >
                    <img src={logo} alt="Organick Logo" style={{ height: 40, marginRight: 8 }} />
                    Organick
                </Typography>

                <Tabs textColor="inherit">
                    <Tab label="Home" component={Link} to="/" />
                    <Tab label="About" component={Link} to="/about" />
                    <Tab label="Shop" component={Link} to="/shop" />
                </Tabs>

                <TextField
                    label="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    size="small"
                    sx={{ mx: 2, width: 200 }}
                />

                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <ShoppingCartIcon />
                    <Typography sx={{ ml: 0.5 }}>(0)</Typography>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
