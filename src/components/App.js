import logo from '../logo.svg';
import './App.css';
import Header from './header/Header.js';
import Footer from './footer/Footer.js';
import Article from './article/Article.js';
import Nav from './nav/Nav.js';
import data from './db.json';

function App(props) {
  let db = data.people;
  return (
    <div className="App">
      <Header />
      <Nav navigation={props.navigation}/>
      <Article db ={db}/>

      <div>
        {/* <Article/> */}
        {/* <Article title="общие принципы работы (x86 CPU FAQ 1.0)" content="Soderjimoe statyi"/>  */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
