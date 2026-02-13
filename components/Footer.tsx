
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          {/* Brand & Contacts */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-4xl font-black tracking-tighter text-black">AUTONO</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">Technology</h4>
                <p className="text-gray-600">+1 123-456-7890</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">About</h4>
                <p className="text-gray-600">info@autono.com</p>
              </div>
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-gray-400">Careers</h4>
                <p className="text-gray-600">500 Terry Francine St.<br/>San Francisco, CA 94158</p>
              </div>
            </div>
          </div>

          {/* Subscribe */}
          <div className="lg:col-span-7 space-y-8">
            <div className="max-w-md">
              <h4 className="text-2xl font-bold mb-4">SUBSCRIBE</h4>
              <p className="text-gray-600 font-light mb-8">Sign up to receive Autono news and updates.</p>
              <form className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 block mb-2">Email *</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full border-b border-black py-2 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <input type="checkbox" id="newsletter" className="w-4 h-4 border-black" />
                  <label htmlFor="newsletter" className="text-sm text-gray-600">Yes, subscribe me to your newsletter!</label>
                </div>
                <button className="px-10 py-3 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex space-x-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Accessibility Statement</a>
          </div>
          
          <div className="text-sm text-gray-400">
            © 2026 by Autono. Powered and secured by Wix
          </div>

          <div className="flex space-x-6 text-black">
            <Linkedin className="w-5 h-5 cursor-pointer hover:text-blue-600" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600" />
            <Instagram className="w-5 h-5 cursor-pointer hover:text-pink-600" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
