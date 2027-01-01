import React,{Component} from "react";
import { Switch, Route, Router, Redirect } from "react-router-dom";
import { createBrowserHistory } from "history";
import { frontendUrl } from "./config.json";

import SubmitData from './components/submitData';
import Navbar from "./components/utils/navbar";
import Footer from "./components/utils/footer";
import Header from "./components/utils/header";
import MiddleSection from "./components/utils/middleSection";
import Service from "./components/utils/service";
import CategoryList from "./components/utils/categoryList";
import CtaSection from "./components/utils/ctaSection";

import "./components/js/script";
import "./components/css/landing.css";

class FrontendRedirect extends Component {
  componentDidMount() {
    window.location.replace(`${frontendUrl}${this.props.to}`);
  }
  render() {
    return null;
  }
}

class App extends Component {

  
  render(){
    const history = createBrowserHistory();
    return (
      <React.Fragment>
        <Navbar/>
        <Header />
        <MiddleSection />
        <Service />
        <CategoryList />
        <CtaSection />
        
        <Switch>
        <Router history={history}>
          <Route
            path="/"
            exact
            render={({ location }) => (
              <Redirect
                to={{
                  pathname: "/landing-page",
                  search: location.search,
                  hash: location.hash,
                }}
              />
            )}
          />
          <Route path="/landing-page" component={SubmitData} />
          <Route path="/add-product" render={() => <FrontendRedirect to="/add-real-estate-ad" />} />
          <Route path="/thank-you" render={() => <FrontendRedirect to="/" />} />
        </Router>
        </Switch>
        
        <Footer/>
      </React.Fragment>
    );
  };
}
export default App;
