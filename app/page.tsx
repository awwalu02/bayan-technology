import Temp from "@/components/text";
import { OurWork } from "@/components/work";
import { WhatWeDo } from "@/components/wedo";
import {OurServices} from "@/components/services";
import { WorkTogether } from "@/components/together";
import { About } from "@/components/about";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
  <div>
  
    <Temp/>
    <OurWork />
    <WhatWeDo />
    <OurServices />
    <WorkTogether />
    <About />
    <Footer />

  </div>
  );
}
