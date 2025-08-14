import { Box, Typography, Grid, Button, Stack } from '@mui/material';
import heroImg from "../assets/images/home_hero.png"
import { CustomButtonGray, CustomButtonYellow } from '../components/ui/CustomButton';
import backImg from "../assets/images/home-hero_bg.png"
import getGarden from "../assets/images/getGarden.jpg"
import getVegetables from "../assets/images/getVegetables.png"
import mandarine from "../assets/images/mandarine.png"
import orgfoods from "../assets/icons/Org_Fds_icon1.svg"
import qualityStandarts from "../assets/icons/Org_Fds_icon2.svg"
import ProductCard from '../components/cards/ProductCard';
import Testimonialimg from "../assets/images/sara_img.jpg";
import Testimonialbg from "../assets/images/Testimonial__img.jpg"
import { StartIcon } from '../assets/icons/start_icon';
import { Persent } from '../js/style';
import Weoffer1 from "../assets/images/product1.png"
import Weoffer2 from "../assets/images/product2.png"
import Weoffer3 from "../assets/images/product3.png"
import Weoffer4 from "../assets/images/product4.png"


const Home = () => {
    return (
        <Box>
            <Box sx={{ position: "relative", backgroundImage: `url(${backImg})`, width: "100%", height: "800px", overflow: "hidden" }}>
                <img
                    src={heroImg}
                    alt="Banner"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover"
                    }}
                />

                <Box
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 200,
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        color: "white",
                    }}
                >
                    <Typography variant="h3" sx={{ fontSize: "30px", fontStyle: "italic", color: "lightgreen.main", fontFamily: "Yellowtail" }}>100% Natural Food</Typography>
                    <Typography variant="h1" sx={{ fontWeight: "bold", width: "400px", color: "lightblue.main", my: "8px", fontSize: "50px" }}>
                        Choose the best healthier way <br /> of life
                    </Typography>
                    <CustomButtonYellow btnTitle={"Explore Now"} />
                </Box>
            </Box>

            <Box sx={{ my: 10, display: "flex", justifyContent: "center", gap: 3, }}>
                <Box
                    sx={{
                        position: "relative",
                        width: "40%",
                        height: 400,
                        overflow: "hidden",
                        borderRadius: 2
                    }}
                >
                    <img
                        src={getGarden}
                        alt="Garden Fresh Fruits"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            px: 4,
                            color: "white",
                        }}
                    >
                        <Typography variant="h1" sx={{ fontStyle: "italic", fontSize: "30px", fontFamily: "Yellowtail" }}>Natural!!</Typography>
                        <Typography variant="h1" sx={{ maxWidth: "300px", fontWeight: "bold" }}>Get Garden Fresh Fruits</Typography>
                    </Box>
                </Box>

                <Box
                    sx={{
                        position: "relative",
                        width: "40%",
                        height: 400,
                        overflow: "hidden",
                        borderRadius: 2
                    }}
                >
                    <img
                        src={getVegetables}
                        alt="Vegetables Offer"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }}
                    />
                    <Box
                        sx={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "flex-start",
                            px: 4,
                            color: "white",
                        }}
                    >
                        <Typography variant="h1" sx={{ fontStyle: "italic", fontSize: "30px", color: "lightgreen.main", fontFamily: "Yellowtail" }}>Offer!!</Typography>
                        <Typography variant="h1" sx={{ color: "lightblue.main", maxWidth: "280px", fontWeight: "bold" }}>
                            Get 10% off on Vegetables
                        </Typography>
                    </Box>
                </Box>
            </Box>
            <Box sx={{
                display: 'flex', background: "lightbrown.main", alignItems: "center",
                p: 4,
                gap: 2,
            }}>
                <img src={mandarine} alt="mandare" />
                <Box>
                    <Typography variant="h1" sx={{ fontStyle: "italic", color: "lightgreen.main", fontFamily: "Yellowtail" }}>About Us</Typography>
                    <Typography variant="h1" sx={{ fontWeight: "bold", color: "lightblue.main", maxWidth: "500px", fontSize: "45px", my: "10px" }}>
                        We Believe in Working
                        Accredited Farmers
                    </Typography>
                    <Typography variant="h1" sx={{ fontSize: "18px", maxWidth: "650px", lineHeight: "165%", color: "lightblack.main" }}>
                        Simply dummy text of the printing and typesetting industry. Lorem had ceased to
                        been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
                    </Typography>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <img src={orgfoods} alt="icon" style={{ height: "100px", width: "100px", backgroundColor: "white" }} />
                        <Box>
                            <Typography variant="h1" sx={{ color: "lightblue.main", fontSize: "25px", fontWeight: "bold" }}>Organic Foods Only</Typography>
                            <Typography variant="h1" sx={{ color: "lightblack.main", fontSize: "18px", mt: "7px" }}>
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum
                            </Typography>

                        </Box>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <img src={qualityStandarts} alt="icon" style={{ height: "100px", width: "100px", backgroundColor: "white" }} />
                        <Box>
                            <Typography variant="h1" sx={{ color: "lightblue.main", fontSize: "25px", fontWeight: "bold" }}>Quality Standards</Typography>
                            <Typography variant="h1" sx={{ color: "lightblack.main", fontSize: "18px", mt: "7px" }}>Simply dummy text of the printing and typesetting industry. Lorem Ipsum</Typography>
                        </Box>
                    </Box>
                    <CustomButtonGray btnTitle={"Shop Now"} />
                </Box>
            </Box>

            <Box sx={{ my: "20px", textAlign: 'center' }}>
                <Typography variant="h1" sx={{ color: "lightgreen.main", fontStyle: "italic", fontFamily: "Yellowtail" }}>Categories</Typography>
                <Typography variant="h2" sx={{ textAlign: "center", mt: "10px" }}>Our Products</Typography>
            </Box>
            <ProductCard limit={8} xs={4} sm={4} md={3} lg={2} />
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                <CustomButtonGray btnTitle="Load More" />
            </Box>

            <Stack style={{ backgroundImage: `url(${Testimonialbg})`, paddingBottom: "164px", paddingTop: "164px" }}>
                <Stack direction={"row"} justifyContent={"center"}>
                    <Stack style={{ textAlign: "center" }}>
                        <Typography style={{ fontStyle: "italic", fontSize: "30px", color: "lightgreen", fontFamily: "Yellowtail" }}>Testimonial</Typography>
                        <Typography style={{ fontSize: "50px", marginTop: "8px", marginBottom: "60px", fontWeight: "800", color: "lightblue", fontFamily: "Yellowtail" }}>What Our Customer Saying?</Typography>
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}> <img src={Testimonialimg} alt="img" width={"125px"} style={{ borderRadius: "60px", marginBottom: "25px", }} />
                            <StartIcon />
                            <Box color='bluegray' style={{ textAlign: "center", fontSize: "18px", maxWidth: "780px", margin: "0 auto", marginTop: "25px", marginBottom: "20px", fontWeight: "400" }} >
                                Simply dummy text of the printing and typesetting industry. Lorem Ipsum simply dummy text of the printing and typesetting industry. Lorem Ipsum has been.
                            </Box>
                        </Box>
                        <Typography color='bluegray' fontStyle={"bold"} style={{ fontSize: "25px", fontWeight: "800", fontFamily: "Yellowtail" }}>
                            Sara Taylor
                        </Typography>
                        <Typography color='lightblack' fontStyle={"bold"} style={{ fontSize: "15px", fontWeight: "400", fontFamily: "Yellowtail" }}>
                            Consumer
                        </Typography>
                        <Grid container justifyContent={'space-between'} alignItems={'center'} spacing={10}>
                            <Persent style={{ backgroundColor: "lightblack.main" }}>
                                <Typography variant='h4' fontSize={"40px"} fontWeight={800}>100%</Typography>
                            </Persent>
                            <Persent style={{ backgroundColor: "lightblack.main" }}>
                                <Typography variant='h4' fontSize={"40px"} fontWeight={800}>285</Typography>
                            </Persent>
                            <Persent style={{ backgroundColor: "lightblack.main" }}>
                                <Typography variant='h4' fontSize={"40px"} fontWeight={800}>350+</Typography>
                            </Persent>
                            <Persent style={{ backgroundColor: "lightblack.main" }}>
                                <Typography variant='h4' fontSize={"40px"} fontWeight={800}>100%</Typography>
                            </Persent>
                        </Grid>
                    </Stack>
                </Stack>
            </Stack>

            <Stack
                sx={{
                    backgroundColor: "bluegray.main",
                    pt: "201px",
                    pb: "200px"
                }}
            >
                <Stack spacing={4}>
                    <Box textAlign="center">
                        <Typography
                            sx={{ fontStyle: "italic", fontSize: "30px", color: "lightgreen", fontFamily: "Yellowtail" }}
                        >
                            Ofter
                        </Typography>
                        <Typography
                            sx={{ fontStyle: "italic", fontSize: "30px", color: "background.default", fontFamily: "Yellowtail" }}
                        >
                            We Offer Organic For You
                        </Typography>
                    </Box>

                    <Grid
                        container
                        spacing={2}
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Grid item>
                            <img src={Weoffer1} alt="img" />
                        </Grid>
                        <Grid item>
                            <img src={Weoffer2} alt="img" />
                        </Grid>
                        <Grid item>
                            <img src={Weoffer3} alt="img" />
                        </Grid>
                        <Grid item>
                            <img src={Weoffer4} alt="img" />
                        </Grid>
                    </Grid>
                </Stack>
            </Stack>

        </Box>
    );
};

export default Home;