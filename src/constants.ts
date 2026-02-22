import { 
  Layout, 
  Search, 
  Pipette, 
  Image as ImageIcon, 
  Type, 
  Settings, 
  Info,
  Monitor,
  Keyboard,
  MousePointer2,
  FileText,
  Zap,
  Ruler,
  ZoomIn,
  HelpCircle,
  ALargeSmall,
  Crop,
  Clipboard
} from "lucide-react";

export interface Module {
  id: string;
  name: string;
  description: string;
  icon: any;
  enabled: boolean;
}

export const MODULES: Module[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    description: "Overview of your system and active modules.",
    icon: Layout,
    enabled: true
  },
  {
    id: "addrun",
    name: "AddRun",
    description: "A quick launcher for applications, files, and more.",
    icon: Search,
    enabled: true
  },
  {
    id: "addzones",
    name: "AddZones",
    description: "Create window layouts to help make multi-tasking easy.",
    icon: Monitor,
    enabled: true
  },
  {
    id: "colorpicker",
    name: "Color Picker",
    description: "A system-wide color picking tool.",
    icon: Pipette,
    enabled: true
  },
  {
    id: "imageresizer",
    name: "Image Resizer",
    description: "Quickly resize one or many images.",
    icon: ImageIcon,
    enabled: true
  },
  {
    id: "textextractor",
    name: "Text Extractor",
    description: "Extract text from anywhere on your screen.",
    icon: Type,
    enabled: true
  },
  {
    id: "keyboardmanager",
    name: "Keyboard Manager",
    description: "Reconfigure your keyboard by remapping keys.",
    icon: Keyboard,
    enabled: true
  },
  {
    id: "powerrename",
    name: "PowerRename",
    description: "A bulk renaming tool with search and replace.",
    icon: FileText,
    enabled: true
  },
  {
    id: "alwaysontop",
    name: "Always On Top",
    description: "Keep any window on top of all other windows.",
    icon: Zap,
    enabled: true
  },
  {
    id: "screenruler",
    name: "Screen Ruler",
    description: "Measure pixels on your screen with ease.",
    icon: Ruler,
    enabled: true
  },
  {
    id: "zoomit",
    name: "ZoomIt",
    description: "Zoom in on your screen and draw on it.",
    icon: ZoomIn,
    enabled: true
  },
  {
    id: "shortcutguide",
    name: "Shortcut Guide",
    description: "Shows a guide of available shortcuts for the current window.",
    icon: HelpCircle,
    enabled: true
  },
  {
    id: "quickaccent",
    name: "Quick Accent",
    description: "An alternative way to type accented characters.",
    icon: ALargeSmall,
    enabled: true
  },
  {
    id: "croplandlock",
    name: "Crop and Lock",
    description: "Crop a window and lock it into a specific area.",
    icon: Crop,
    enabled: true
  },
  {
    id: "advancedpaste",
    name: "Advanced Paste",
    description: "Transform clipboard content into any format you need.",
    icon: Clipboard,
    enabled: true
  }
];
