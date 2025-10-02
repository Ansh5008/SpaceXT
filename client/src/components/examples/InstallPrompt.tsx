import InstallPrompt from '../InstallPrompt';

export default function InstallPromptExample() {
  return (
    <div className="relative h-96 p-4">
      <p className="text-muted-foreground mb-4">
        Install prompt will appear when the app can be installed as a PWA
      </p>
      <InstallPrompt />
    </div>
  );
}
