
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className=" border-t-2 border-black bg-gray-950">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <Image src="/blacklogo.png" width={60} height={70} alt="Egal logo" className="rounded-full" />
              <span>V-Egal</span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              Connect, chat, and share moments with the people who matter.
              V-Egal makes communication simple, fast, and secure.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition hover:text-sky-400">
                  Home
                </Link>
              </li>
            
              <li>
                <Link href="#features" className="transition hover:text-sky-400" >
                  Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-semibold">Legal</h3>

            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="transition hover:text-sky-400">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition hover:text-sky-400">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/security" className="transition hover:text-sky-400" >
                  Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-4  pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} V-Egal. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">
              GitHub
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="transition hover:text-foreground">
              LinkedIn
            </a>
            <a href="mailto:contact@vegal.app"  className="transition hover:text-foreground">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

