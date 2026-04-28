import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Layout from "./components/layout";
import { pageRoutes } from "./routers";
import NotFound from "./pages/not-found";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            {pageRoutes.map((eachRoute, i) => {
              const Element = eachRoute.element;
              return (
                <Route
                  key={i}
                  path={eachRoute.path}
                  element={
                    eachRoute.layout ? (
                      <Layout>
                        <Element />
                      </Layout>
                    ) : (
                      <>
                        <Element />
                      </>
                    )
                  }
                />
              );
            })}
            ;
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
