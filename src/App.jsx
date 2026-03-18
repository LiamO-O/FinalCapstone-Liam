import './App.css';
import Practice from './Practice';
import flyingPic from './assets/flyingrat.jpg';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Food from './components/Food.jsx';
function App() {
  

  return (
    <div>
      <Practice />
      <Header />
      <main>
        <h2>Welcom to my website</h2>

      <img src={flyingPic} alt="this is a pic " width="200"/ >
      </main>
      <Footer />


     
    </div>
  );
}

export default App;
