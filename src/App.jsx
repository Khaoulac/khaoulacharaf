import Nav from './components/Nav.jsx'
import Home from "./components/Home.jsx"
import Services from './components/Services.jsx';
import "./App.css";
import Chambres from './components/Chambres.jsx';
import Contact from './components/Contact.jsx';

const Service = [
  {
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874",
    titel: "Spa"
  },
  {
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    titel: "Luxury Rooms"
  },
  {
    img: "https://images.unsplash.com/photo-1551632811-561732d1e306",
    titel: "Swimming Pool"
  },
  {
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    titel: "Restaurant"
  },
  {
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
    titel: "Gym"
  },
  {
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    titel: "Hotel View"
  }
];

const ChambresData = [
  {
    img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
    titel: "Suite Deluxe",
    price: "$250 / night",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    titel: "Double Room",
    price: "$180 / night",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  },
  {
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    titel: "Single Room",
    price: "$120 / night",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
  }
];

function App() {

  return (
    <>
      <Nav></Nav>
      <Home></Home>
      <Services info={Service}></Services>
      <Chambres data={ChambresData}></Chambres>$
      <Contact></Contact>
    </>
  )
}

export default App
