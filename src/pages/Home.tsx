import Hero from "../components/Hero";
import BestSeller from "./BestSeller";
import LatestCollection from "./LatestCollection";

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <BestSeller />
    </div>
  );
};

export default Home;
