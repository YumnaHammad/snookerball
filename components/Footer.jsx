import Link from 'next/link';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#01040D] border-t border-white/5 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="block mb-6">
                            <span className="text-3xl font-bold gold-gradient tracking-tighter">
                                EFREN
                            </span>
                            <div className="text-[10px] uppercase tracking-[0.4em] text-luxury-silver/40 mt-1">
                                Sports & Events
                            </div>
                        </Link>
                        <p className="text-luxury-silver/60 text-sm leading-relaxed max-w-xs">
                            Experience the pinnacle of sports and luxury events. From championship billiards to elite corporate gatherings.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Services', 'Experience', 'Gallery'].map((item) => (
                                <li key={item}>
                                    <Link href={`#${item.toLowerCase()}`} className="text-luxury-silver/60 hover:text-luxury-gold transition-colors text-sm">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3 text-luxury-silver/60 text-sm">
                                <MapPin size={16} className="text-luxury-gold" />
                                <span>123 Luxury Lane, Elite City</span>
                            </li>
                            <li className="flex items-center space-x-3 text-luxury-silver/60 text-sm">
                                <Phone size={16} className="text-luxury-gold" />
                                <span>+1 (234) 567-890</span>
                            </li>
                            <li className="flex items-center space-x-3 text-luxury-silver/60 text-sm">
                                <Mail size={16} className="text-luxury-gold" />
                                <span>info@efrensports.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-luxury-gold uppercase tracking-widest text-sm font-bold mb-6">Follow Us</h4>
                        <div className="flex space-x-4">
                            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-luxury-silver/60 hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300">
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-luxury-silver/30 text-[10px] uppercase tracking-widest">
                    <p>© 2026 Efren Sports and Events. All Rights Reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-luxury-gold">Privacy Policy</Link>
                        <Link href="#" className="hover:text-luxury-gold">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
