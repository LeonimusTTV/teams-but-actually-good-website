import {
  Apple,
  BellOff,
  ChartBar,
  Chrome,
  Cog,
  Compass,
  Copy,
  Flame,
  Globe,
  ImagePlay,
  Keyboard,
  Monitor,
  PictureInPicture2,
  Puzzle,
  SmilePlus,
  Terminal,
  UserPen,
  UserRoundCheck,
  UserStar,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Apple,
  BellOff,
  ChartBar,
  Chrome,
  Cog,
  Compass,
  Copy,
  Flame,
  Globe,
  ImagePlay,
  Keyboard,
  Monitor,
  PictureInPicture2,
  SmilePlus,
  Terminal,
  UserPen,
  UserRoundCheck,
  UserStar,
};

export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] ?? Puzzle;
}
