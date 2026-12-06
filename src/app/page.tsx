import Loader from "@/components/Loader";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Story from "@/components/home/Story";
import Credentials from "@/components/home/Credentials";
import WorkStack from "@/components/home/WorkStack";
import Decisions from "@/components/home/Decisions";
import Finale from "@/components/home/Finale";

export default function Home() {
  return (
    <>
      <Loader />
      <Hero />
      <Manifesto />
      <Story />
      <Credentials />
      <WorkStack />
      <Decisions />
      <Finale />
    </>
  );
}
