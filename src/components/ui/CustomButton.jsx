import { Button } from "@mui/material"
import btnRigth from "../../assets/icons/btnRight.svg"
export const CustomButtonYellow = ({ btnTitle }) => {
    return (
        <div>
            <Button
                variant="contained"
                sx={{
                    height: "50px",
                    mt: 2,
                    gap: "8px",
                    color: "black",
                    fontWeight: "bold",
                    backgroundColor: "yellow.main",
                    "&:hover": { backgroundColor: "#dcb835ff" }
                }}
            >
                {btnTitle} <img src={btnRigth} alt="btn" />
            </Button>
        </div>
    )
}
export const CustomButtonGray = ({ btnTitle }) => {
    return (
        <div>
            <Button
                variant="contained"
                sx={{
                    height: "50px",
                    mt: 2,
                    gap: "8px",
                    color: "white",
                    fontWeight: "bold",
                    backgroundColor: "lightblue.main",
                    "&:hover": { backgroundColor: "#212121ff" }
                }}
            >
                {btnTitle} <img src={btnRigth} alt="btn" />
            </Button>
        </div>
    )
}
