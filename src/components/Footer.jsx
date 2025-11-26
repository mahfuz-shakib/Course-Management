import Link from 'next/link';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">CourseHub</h3>
            <p className="text-sm">
              Your premier destination for quality online courses. Learn, grow, and excel with our curated course collection.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">Home</Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white transition">Courses</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">About Us</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/courses?category=Web Development" className="hover:text-white transition">Web Development</Link></li>
              <li><Link href="/courses?category=Data Science" className="hover:text-white transition">Data Science</Link></li>
              <li><Link href="/courses?category=Design" className="hover:text-white transition">Design</Link></li>
              <li><Link href="/courses?category=Business" className="hover:text-white transition">Business</Link></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition" aria-label="Facebook">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="hover:text-white transition" aria-label="Twitter">
                <FaTwitter className="text-2xl" />
              </a>
              <a href="#" className="hover:text-white transition" aria-label="LinkedIn">
                <FaLinkedin className="text-2xl" />
              </a>
              <a href="#" className="hover:text-white transition" aria-label="GitHub">
                <FaGithub className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} CourseHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}


