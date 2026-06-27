import Button from "../../components/common/Button";
import { ShowcaseSection } from "../../components/dev/ShowcaseSection";
import CTABanner from "../../components/sections/CTA";

export default function Components() {
  return (
    <>
      <ShowcaseSection title="Common">
        <Button variant={"primary"}>Primary</Button>
      </ShowcaseSection>
      <ShowcaseSection title="Section">
        CTA
        <CTABanner></CTABanner>
      </ShowcaseSection>
    </>
  );
}
