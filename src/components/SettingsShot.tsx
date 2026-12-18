import "./SettingsShot.css";
import jpg900 from "../assets/settings-panel-900.jpg";
import jpg1800 from "../assets/settings-panel-1800.jpg";
import webp900 from "../assets/settings-panel-900.webp";
import webp1800 from "../assets/settings-panel-1800.webp";

/** The real settings tab, stuck on the sheet like a big photo sticker. */
export default function SettingsShot() {
  return (
    <figure className="shot">
      <picture>
        <source type="image/webp" srcSet={`${webp900} 900w, ${webp1800} 1800w`} sizes="(max-width: 900px) 100vw, 60vw" />
        <img
          src={jpg1800}
          srcSet={`${jpg900} 900w, ${jpg1800} 1800w`}
          sizes="(max-width: 900px) 100vw, 60vw"
          width={1800}
          height={792}
          loading="lazy"
          decoding="async"
          alt="The Teams but (actually) good settings tab inside Microsoft Teams: eleven plugins with on/off switches, a Themes row with Default (Teams), Custom Themes and Example Theme, and a Sync section to upload, download, export or import your settings."
        />
      </picture>
      <figcaption>
        <span>Settings › Teams but (actually) good Settings</span>
        <span>Real screenshot</span>
      </figcaption>
    </figure>
  );
}
