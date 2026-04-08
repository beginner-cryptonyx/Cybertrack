import ResponsiveView from "../ResponsiveView";
import { MobileNav } from "./MobileNav";
import DesktopNav from "./DesktopNav";






export default function Nav() {
  return <ResponsiveView mobile={<MobileNav/>} desktop={<DesktopNav />} />;
}
