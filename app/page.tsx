import { Header } from "@/components/ui/header";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full h-screen">
      <main className="w-full h-5000">
        <div className="flex-col flex-1 w-full h-full bg-background items-center justify-center dark:bg-black">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[100vh] max-h-400 max-w-350"
            style={{
              backgroundImage: `url('/background-cup.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'top',
              backgroundRepeat: 'no-repeat',
              maskImage: `
                linear-gradient(to bottom, black 90%, transparent 100%),
                linear-gradient(to right, transparent 0%, black 1%, black 99%, transparent 100%)
              `,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'intersect',
            }}
          >
          </div>
        </div>
      </main>
    </div>
  );
}
