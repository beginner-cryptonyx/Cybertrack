import Card, { type CardProps } from "../common/Card";

interface FeatureGridProps {
  cards: CardProps[];
}

export default function FeatureGrid({ cards }: FeatureGridProps) {
  return (
    <div className="grid grid-cols-3">
      {cards.map((card, i) => {
        return <Card {...card} key={i}></Card>;
      })}
    </div>
  );
}
