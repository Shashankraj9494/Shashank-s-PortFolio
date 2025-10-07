import { Timeline } from "../components/Timeline";
import { certificates } from "../constants";
const Experiences = () => {
  return (
    <div className="w-full">
      <Timeline data={certificates} />
    </div>
  );
};

export default Experiences;
