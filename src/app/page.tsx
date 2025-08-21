import HeroSection from "../Components/Hero"
import Testimonial_Section from "../Components/Hero2";
import Spa_Treatment from "../Components/Hero3";
import Video_Section from "../Components/Hero4";
export default function Home() {
  return (
    <main className="min-h-screen w-[95%] m-auto text-gray-200 overflow-hidden px-5">
    <HeroSection/>
    <Testimonial_Section/>
    <Spa_Treatment/>
    <Video_Section/>
    </main>);
}
