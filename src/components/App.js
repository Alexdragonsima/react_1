import logo from '../logo.svg';
import './App.css';
import Header from './header/Header.js';
import Footer from './footer/Footer.js';
import Article from './article/Article.js';
import Nav from './nav/Nav.js';

function App(props) {
  return (
    <div className="App">
      <Header />
      <nav navigation={props.navigatoin}/>
      <Article/>
      <Article title="общие принципы работы (x86 CPU FAQ 1.0)" content="Soderjimoe statyi"/> 
      <Footer />
    </div>
  );
}

export default App;
