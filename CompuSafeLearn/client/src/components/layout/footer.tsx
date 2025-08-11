import { Link } from "wouter";
import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-edu-blue rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={16} />
              </div>
              <h3 className="text-xl font-bold">CompuSafe</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Interactive cybersecurity education platform helping students master encryption concepts through hands-on learning.
            </p>
            <p className="text-sm text-gray-400">© 2024 CompuSafe. All rights reserved.</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Learn</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/symmetric" data-testid="footer-link-symmetric">
                  <span className="hover:text-white transition-colors">Symmetric Encryption</span>
                </Link>
              </li>
              <li>
                <Link href="/asymmetric" data-testid="footer-link-asymmetric">
                  <span className="hover:text-white transition-colors">Asymmetric Encryption</span>
                </Link>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">Digital Signatures</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">Hashing</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">Documentation</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">Tutorials</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">FAQ</span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">Support</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
