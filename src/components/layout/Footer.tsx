import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Github, Twitter, Instagram, Youtube, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-gray-100">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* Main Links */}
          <div className="flex flex-col space-y-4">
            <Link
              href="/shop"
              className="font-black uppercase italic tracking-tighter hover:text-gray-500 transition-colors"
            >
              Get Help
            </Link>
            <Link
              href="/shop"
              className="font-black uppercase italic tracking-tighter hover:text-gray-500 transition-colors"
            >
              Order Status
            </Link>
            <Link
              href="/shop"
              className="font-black uppercase italic tracking-tighter hover:text-gray-500 transition-colors"
            >
              Shipping & Delivery
            </Link>
            <Link
              href="/shop"
              className="font-black uppercase italic tracking-tighter hover:text-gray-500 transition-colors"
            >
              Returns
            </Link>
          </div>

          {/* About */}
          <div>
            <h4 className="font-black uppercase italic tracking-tighter mb-4">
              About Nike
            </h4>
            <ul className="space-y-2 text-sm text-white">
              <li>
                <Link href="#" className="hover:text-gray-500 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-gray-500 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-gray-500 transition-colors">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-gray-500 transition-colors">
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-black uppercase italic tracking-tighter mb-4">
              Social
            </h4>
            <div className="flex space-x-4">
              <Link
                href="#"
                className="bg-gray-100 p-2 text-black rounded-full hover:bg-gray-200 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="bg-gray-100 p-2 text-black rounded-full hover:bg-gray-200 transition-colors"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="bg-gray-100 p-2 text-black rounded-full hover:bg-gray-200 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="bg-gray-100 p-2 text-black rounded-full hover:bg-gray-200 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-black uppercase italic tracking-tighter mb-4">
              Join Us
            </h4>
            <p className="text-sm text-gray-500 mb-4">
              Become a member for the best Nike products, inspiration and
              community. Because everything is better as a Member.
            </p>
            <Link
              href="/signup"
              className="text-sm font-bold underline underline-offset-4 uppercase"
            >
              Join Us
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="font-bold">United States</span>
            </div>
            <span className="text-gray-400">
              © 2024 Nike, Inc. All Rights Reserved
            </span>
          </div>

          <div className="flex space-x-6 text-[10px] text-gray-500 uppercase font-bold">
            <Link href="#" className="hover:text-black transition-colors">
              Guides
            </Link>
            <Link href="#" className="hover:text-black transition-colors">
              Terms of Sale
            </Link>
            <Link href="#" className="hover:text-black transition-colors">
              Terms of Use
            </Link>
            <Link href="#" className="hover:text-black transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
