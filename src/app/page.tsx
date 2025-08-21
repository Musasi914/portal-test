import CanvasComponent from "./Canvas";
import Overlay from "./Overlay";

export default function Home() {
  return (
    <div>
      <div className="fixed inset-0 -z-10">
        <CanvasComponent />
      </div>
      <Overlay />
    </div>
  );
}
