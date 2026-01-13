import { Routes, Route } from "react-router-dom";
import FunnelList from "./pages/FunnelList";
import { FunnelLayout } from "./layouts/FunnelLayout";
import { FunnelStartRedirect } from "./pages/funnel/FunnelStartRedirect";
import { FunnelStep } from "./pages/funnel/FunnelStep";
import { FunnelEmail } from "./pages/funnel/FunnelEmail";
import { FunnelResults } from "./pages/funnel/FunnelResults";
import { FunnelCheckout } from "./pages/funnel/FunnelCheckout";
import { FunnelOrder } from "./pages/funnel/FunnelOrder";
import { FunnelInterstitial } from "./pages/funnel/FunnelInterstitial";
import { FunnelNotFound } from "./pages/funnel/FunnelNotFound";

// Old static routes (kept for reference/migration)
// import Step1 from "./pages/Step1";
// import Step2 from "./pages/Step2";
// import Step3 from "./pages/Step3";
// import Checkout from "./pages/Checkout";
// import ThankYou from "./pages/ThankYou";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<FunnelList />} />

      {/* Dynamic funnel routes */}
      <Route path="/:funnelSlug" element={<FunnelLayout />}>
        <Route index element={<FunnelStartRedirect />} />
        <Route path="step/:stepNum" element={<FunnelStep />} />
        <Route path="email" element={<FunnelEmail />} />
        <Route path="results" element={<FunnelResults />} />
        <Route path="checkout" element={<FunnelCheckout />} />
        <Route path="order" element={<FunnelOrder />} />
        <Route path="interstitial/:slug" element={<FunnelInterstitial />} />
        <Route path="*" element={<FunnelNotFound />} />
      </Route>

      {/* Old static routes - uncomment if needed during migration */}
      {/* <Route path="/step-1" element={<Step1 />} />
      <Route path="/step-2" element={<Step2 />} />
      <Route path="/step-3" element={<Step3 />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/thank-you" element={<ThankYou />} /> */}
    </Routes>
  );
}
