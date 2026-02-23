'use client';

export default function Location() {
    return (
        <section className="py-24 bg-luxury-blue border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-bold mb-4">Location</h2>
                        <h3 className="text-4xl md:text-6xl font-bold text-white mb-8">Visit the Venue</h3>

                        <div className="space-y-8">
                            <div>
                                <h4 className="text-luxury-gold text-sm uppercase tracking-widest font-bold mb-3">Address</h4>
                                <p className="text-luxury-silver/60 text-lg leading-relaxed">
                                    123 Luxury Lane, Elite Plaza Suite 500<br />
                                    Central District, Metro City 90021
                                </p>
                            </div>

                            <div>
                                <h4 className="text-luxury-gold text-sm uppercase tracking-widest font-bold mb-3">Hours of Excellence</h4>
                                <ul className="text-luxury-silver/60 space-y-2">
                                    <li className="flex justify-between max-w-xs">
                                        <span>Mon - Thu</span>
                                        <span className="text-white">10:00 - 00:00</span>
                                    </li>
                                    <li className="flex justify-between max-w-xs">
                                        <span>Fri - Sat</span>
                                        <span className="text-white">10:00 - 02:00</span>
                                    </li>
                                    <li className="flex justify-between max-w-xs">
                                        <span>Sunday</span>
                                        <span className="text-white">12:00 - 22:00</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="h-[500px] w-full relative luxury-border p-1 grayscale">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12648.513333333333!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1654321098765!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Venue Location"
                        />
                        <div className="absolute inset-0 bg-luxury-blue/10 pointer-events-none" />
                    </div>
                </div>
            </div>
        </section>
    );
}
