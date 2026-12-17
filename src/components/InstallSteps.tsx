import "./InstallSteps.css";

const steps = [
  {
    title: "Grab your file",
    body: "Desktop app for Windows, macOS or Linux, or an extension for your browser.",
  },
  {
    title: "Open Teams with it",
    body: "The desktop app loads Teams for you. The extension kicks in on the Teams web app.",
  },
  {
    title: "Pick your plugins",
    body: "Settings › Teams but (actually) good. Flip what you want. Syncing settings across machines is optional, through Discord.",
  },
];

export default function InstallSteps() {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="steps__n" aria-hidden="true">
            {i + 1}
          </span>
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
