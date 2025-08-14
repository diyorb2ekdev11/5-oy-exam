import React, { useState } from 'react';
import { Box, Typography, Grid, TextField, Button, Stack } from '@mui/material';
import footerImg from "../../assets/images/footer_img.png"
import { CustomButtonGray } from '../../components/ui/CustomButton';
import CustomInput from '../../components/ui/CustomInput';
const Footer = () => {
    const [email, setEmail] = useState('');

    return (
        <Box sx={{ p: 4, bgcolor: '', color: 'black'}} >
            <Box
                sx={{
                    backgroundImage: `url(${footerImg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: "323px"
                }}
            >
                <Stack direction={"row"} alignItems={"center"} justifyContent={"center"} paddingTop={"100px"} gap={"15px"}>
                    <Typography>Subscribe to
                        our Newsletter
                    </Typography>
                    <Stack direction={"row"} alignItems={"center"} gap={"15px"}>
                        <CustomInput inputText={"Enter Email Address"} />
                        <CustomButtonGray btnTitle={"Subscribe"} />
                    </Stack>
                </Stack>
            </Box>
            <Grid container spacing={4} marginTop={"108px"} direction={"row"} justifyContent={"center"}>
                <Grid item xs={4}>
                    <Typography>Contact Us</Typography>
                    <Typography>Email: needhelp@Organia.com</Typography>
                    <Typography>Phone: 666 888 888</Typography>
                </Grid>
                <Grid item xs={4}>
                    <Typography>Organick</Typography>
                    <Typography>Simply dummy text...</Typography>
                </Grid>
                <Grid item xs={4}>
                    <Typography>Utility Pages</Typography>
                    <Typography>404 Not Found</Typography>
                </Grid>
            </Grid>
            
        </Box>
    );
};

export default Footer;