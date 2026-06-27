import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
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
        <Card icon="AlignHorizontalDistributeCenterIcon" title="Good morning" description={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam aliquet pretium interdum. Aliquam erat volutpat. Duis feugiat neque non elementum semper. Sed pharetra, nulla vitae tristique tempus, leo magna egestas arcu, quis ultrices ante ex id ante. Aenean sed tincidunt nulla, a vulputate ipsum. Integer eu dui rhoncus, molestie mi eu, luctus eros. "}></Card>
        Card grid:
        
      </ShowcaseSection>
    </>
  );
}
