import Nav from './components/Nav.jsx'
import Home from "./components/Home.jsx"
import Services from './components/Services.jsx';
import "./App.css";
import Chambres from './components/Chambres.jsx';
import Contact from './components/Contact.jsx';

const Service = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0ltPFFRwQ-3FwJeqXlBZobscHkgL2qy31tA&s",
    title: "Desert Spa"
  },
  {
    img: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/503561028.jpg?k=8c18c07b274be43d0369d5d86cdf1627194b61d27a148546efe4529538a2b805&o=",
    title: "Luxury Desert Camp"
  },
  {
    img: "https://www.marrakech-desert-trips.com/wp-content/uploads/2023/10/Sunset-camel-trek-in-Merzouga-1024x683.jpg",
    title: "Sunset Camel Ride"
  },
  {
    img: "https://www.royalmansour.com/wp-content/uploads/2023/06/RM-LA-GRANDE-TABLE-MAROCAINE-4.jpg",
    title: "Moroccan Restaurant"
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPzt09HQZvHD987CEsZwqlxNM65hPcgPXb6A&s",
    title: "Traditional Hammam"
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6J-AxtCr3u1g1jpSAUZvGUe9x5Hm0RT35EQ&s",
    title: "Desert Panorama"
  }
];

const ChambresData = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFx8cBoecpGhf-Bmyokn7JpGC3lMs2bZyLhQ&s",
    title: "Desert Luxury Tent",
    price: "$220 / night",
    desc: "Experience a luxury stay under the stars in the Sahara."
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmmSVg4Vz-JfbumO8eaIhRY9klFNaeWZB9dA&s",
    title: "Riad Style Room",
    price: "$150 / night",
    desc: "Traditional Moroccan design with modern comfort."
  },
  {
    img: "https://static-resources-elementor.mirai.com/wp-content/uploads/sites/808/HOME_02_APARTAMENTOS.jpg",
    title: "Oasis View Room",
    price: "$180 / night",
    desc: "Relaxing room with a beautiful view of palm oasis."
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
