import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import MyFiles from "./pages/MyFiles";
import PublicFileView from "./pages/PublicFileView";
import Subscription from "./pages/Subsrciption";
import Transactions from "./pages/Transactions";
import Upload from "./pages/Upload";

const App = ()=>{
return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/my-files" element={<MyFiles />} />
    <Route path="/public-file-view" element={<PublicFileView />} />
    <Route path="/subscription" element={<Subscription />} />
    <Route path="/transactions" element={<Transactions />} />
    <Route path="/upload" element={<Upload />} />
  </Routes>
  </BrowserRouter>
)
}

export default App;