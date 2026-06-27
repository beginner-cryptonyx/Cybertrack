import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { ShowcaseSection } from "../../components/dev/ShowcaseSection";
import CTABanner from "../../components/sections/CTA";
import Table from "../../components/sections/Table";
import VerticalTabs from "../../components/sections/VerticalTabs";

export const featuresTableData = {
  leftHeading: "Feature",
  rightHeading: "Description",
  items: [
    {
      heading: "Real-time Collaboration",
      description:
        "Edit documents simultaneously with your team members with low-latency syncing and live cursor presence.",
    },
    {
      heading: "Advanced Analytics",
      description:
        "Gain deep insights into user behavior with customizable dashboards, automated weekly reports, and data export features.",
    },
    {
      heading: "End-to-End Encryption",
      description:
        "Your data is secured with AES-256 encryption both at rest and in transit. We prioritize your privacy above all else.",
    },
    {
      heading: "Automated Workflows",
      description:
        "Connect your favorite tools and automate repetitive tasks with our intuitive drag-and-drop builder.",
    },
    {
      heading: "24/7 Priority Support",
      description:
        "Get round-the-clock access to our dedicated engineering support team via live chat, email, or phone.",
    },
  ],
};

export const tabItemsData = [
  {
    title: "Profile Settings",
    content: "Manage your public profile, update your avatar, change your display name, and configure your bio settings.",
  },
  {
    title: "Security & Privacy",
    content: "Update your password, enable two-factor authentication (2FA), and manage active sessions across your devices.",
  },
  {
    title: "Notifications",
    content: "Choose when and how you want to be alerted. Customize email, desktop push notifications, and SMS alerts.",
  },
  {
    title: "Billing & Plans",
    content: "View your current subscription, update payment methods, download past invoices, and upgrade your plan.",
  },
];

export default function Components() {
  return (
    <>
      <ShowcaseSection title="Common">
        <Button variant={"primary"}>Primary</Button>
      </ShowcaseSection>
      <ShowcaseSection title="Section">
        CTA
        <CTABanner></CTABanner>
        <Card
          icon="AlignHorizontalDistributeCenterIcon"
          title="Good morning"
          description={
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam aliquet pretium interdum. Aliquam erat volutpat. Duis feugiat neque non elementum semper. Sed pharetra, nulla vitae tristique tempus, leo magna egestas arcu, quis ultrices ante ex id ante. Aenean sed tincidunt nulla, a vulputate ipsum. Integer eu dui rhoncus, molestie mi eu, luctus eros. "
          }
        ></Card>
        <Table
          leftHeading={featuresTableData.leftHeading}
          rightHeading={featuresTableData.rightHeading}
          items={featuresTableData.items}
        />

        <VerticalTabs items={tabItemsData}></VerticalTabs>
      </ShowcaseSection>
    </>
  );
}
