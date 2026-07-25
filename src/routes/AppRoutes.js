import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import JsonServer from "../pages/JsonServer";
import JsonAPI from "../pages/JsonAPI";
import ReactJsonAPI from "../pages/ReactJsonAPI";
import ReactFormData from "../pages/ReactFormData";
import ReactUseEffect from "../pages/ReactUseEffect";
import ReactUseState from "../pages/ReactUseState";

function AppRoutes(){
    return(
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />}/>
                <Route path="json-server" element={<JsonServer />}/>
                <Route path="json-api" element={<JsonAPI />}/>
                <Route path="react-json-api" element={<ReactJsonAPI/>}/>
                <Route path="react-UseState" element={<ReactUseState/>}/>
                <Route path="react-UseEffect" element={<ReactUseEffect/>}/>
                <Route path="react-formdata" element={<ReactFormData/>}/>
            </Route>
        </Routes>
    )
}
export default AppRoutes