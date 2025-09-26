import React, { Suspense } from "react";

// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

import Navbar from "./Componend/Navbar/Navbar";
import Footer from "./Componend/Footer/Footer";
import Userr from "./Componend/User/Userr";
import Spinner from "./Componend/Spinner/Spinner";

const fetchData = async () => {
  const res = await fetch("/isshu.json");
  return res.json();
};

const userData = fetchData();

const App = () => {
  return (
    <div className="bg-gray-200">
      <Navbar></Navbar>

      <Suspense fallback={<Spinner></Spinner>}>
        <Userr userData={userData}></Userr>
      </Suspense>

      <Footer></Footer>
    </div>
  );
};

export default App;
