import { Outlet } from "react-router-dom";
import { Footers } from "../UI/Footer"
import { Headers } from "../UI/Headers"
// import { Country } from "./CountryDetails.jsx";

export const AppLayout = () => {
    return (
    <>
    <Headers />
    <Outlet />

    {/* <Country/> */}

    <Footers />
    </>
    );
}