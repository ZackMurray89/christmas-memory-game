import type { ChristmasIcon } from "@/types/game.types";

interface CardImageProps {
  icon: ChristmasIcon;
  className?: string;
}

const icons = import.meta.glob("@/assets/christmas-icons/*.svg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const iconMap = Object.keys(icons).reduce((acc, path) => {
  const name = path.split("/").pop()?.replace(".svg", "") as ChristmasIcon;
  acc[name] = icons[path];
  return acc;
}, {} as Record<ChristmasIcon, string>);

function CardImage({ icon, className = "" }: CardImageProps) {
  return <img src={iconMap[icon]} alt={icon} className={className} />;
}

export default CardImage;
