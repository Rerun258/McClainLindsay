import Link from "next/link";
import { Geist } from "next/font/google";

const sans = Geist({ subsets: ["latin"] });

export default function NotFound() {
  return (
    <main className={`${sans.className} flex min-h-svh items-center`}>
      <div className="wrap w-full py-16">
        <p className="text-7xl font-semibold tracking-tighter text-accent sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Delivery attempted. Nobody home.
        </h1>
        <p className="mt-6 max-w-xl text-lg">
          I do 120 to 200 stops a shift and I still couldn’t find this address. The page you wanted was moved,
          deleted, or never existed.
        </p>

        <div className="panel mt-10 max-w-md gap-2 text-base">
          <p><span className="text-muted">Package:</span> The page you were looking for</p>
          <p><span className="text-muted">Status:</span> Left at the wrong address</p>
          <p><span className="text-muted">Driver’s note:</span> Try to Re-initalize the power distribution to your device. (turn it off and on again)</p>
        </div>

        <p className="mt-10">
          <Link href="/" className="btn btn-primary inline-block">
            Back to the homepage
          </Link>
        </p>
      </div>
    </main>
  );
}