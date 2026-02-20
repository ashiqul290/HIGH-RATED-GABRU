import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "./page/Home";
import Rootlayout from "./Layout/Rootlayout";
import Health from "./page/Health";
import MentalHealth from "./page/MentalHealth";
import Nutrition from "./page/Nutrition";
import BEAUTY from "./page/BEAUTY";
import DRUGSANDMEDICATION from "./page/DRUGSANDMEDICATION";
import Celebrities from "./page/CELEBRITIES";
import SexualHealth from "./page/SexualHealth";
import WeightLoss from "./page/WeightLoss";
import WeightGain from "./page/WeightGain";
import Disease from "./page/Disease";
import Reviews from "./page/Reviews";


function App() {
  const router =createBrowserRouter([
    {
      path: "/",
      Component: Rootlayout,
      children: [
        { index: true, Component: Home },
        { path: "health", Component: Health },
        { path: "health/mental-health", Component: MentalHealth },
        { path: "health/sexual-health", Component: SexualHealth },
        { path: "health/weight-loss", Component: WeightLoss },
        { path: "health/weight-gain", Component: WeightGain },
        { path: "health/disease", Component: Disease },
        { path: "health/reviews", Component: Reviews },
        { path: "nutrition", Component: Nutrition },
        { path: "beuty", Component: BEAUTY },
        { path: "drugs-and-medication", Component: DRUGSANDMEDICATION },
        { path: "celebrities", Component: Celebrities },
       
      ],
    },
  ]);

  return (
    <>
     <RouterProvider router={router} />
    </>
  )
}

export default App
