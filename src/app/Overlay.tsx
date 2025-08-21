"use client";
import { useStore } from "@/store";

export default function Overlay() {
  const intro = useStore((state) => state.intro);

  if (!intro) return null;
  return (
    <main>
      <section className="h-screen ">
        <div className="flex h-full w-full items-center justify-center">
          <h1 className="text-4xl font-bold">Hello</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quos.
          </p>
        </div>
      </section>
      <section className="h-screen ">
        <div className="flex h-full w-full items-center justify-center">
          <h1 className="text-4xl font-bold">Hello</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quos.
          </p>
        </div>
      </section>
      <section className="h-screen ">
        <div className="flex h-full w-full items-center justify-center">
          <h1 className="text-4xl font-bold">Hello</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quos.
          </p>
        </div>
      </section>
    </main>
  );
}
