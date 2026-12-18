import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import api from '../utils/api';
import { isValidEmail, isValidPhone, MAX_MESSAGE_LENGTH } from '../utils/validation';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });
    const [services, setServices] = useState([]);
    const [status, setStatus] = useState('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await api.get('/services/');
                setServices(response.data);
            } catch { /* silently fail */ }
        };
        fetchServices();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'message' && value.length > MAX_MESSAGE_LENGTH) return;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMessage('');

        if (!formData.name.trim()) { setErrorMessage('Name is required.'); setStatus('error'); return; }
        if (!isValidEmail(formData.email)) { setErrorMessage('Please enter a valid email address.'); setStatus('error'); return; }
        if (formData.phone && !isValidPhone(formData.phone)) { setErrorMessage('Please enter a valid phone number.'); setStatus('error'); return; }
        if (!formData.message.trim()) { setErrorMessage('Message is required.'); setStatus('error'); return; }

        try {
            const payload = {
                ...formData,
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                message: formData.message.trim(),
                service: formData.service || null,
            };
            await api.post('/messages/', payload);
            setStatus('success');
            setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        } catch {
            setStatus('error');
            setErrorMessage('Failed to send message. Please try again later.');
        }
    };

    return (
        <>
        <Helmet>
            <title>Contact Crystal Events | Wedding & Event Enquiries Ireland</title>
            <meta name="description" content="Get in touch with Crystal Events to plan your dream wedding or event in Ireland. Call, email, or send a message — we'd love to hear from you." />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href="https://www.crystaleventsie.com/contact" />
            <meta property="og:title" content="Contact Crystal Events | Wedding & Event Enquiries Ireland" />
            <meta property="og:description" content="Get in touch with Crystal Events to plan your dream wedding or event in Ireland. Call, email, or send a message — we'd love to hear from you." />
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://www.crystaleventsie.com/contact" />
        </Helmet>

        <div className="font-sans relative overflow-hidden section-gold-glow">
            {/* Decorative orbs */}
            <div className="orb orb-gold w-[400px] h-[400px] -top-20 -right-20 opacity-[0.08]" />
            <div className="orb orb-teal w-[300px] h-[300px] bottom-20 -left-20 opacity-[0.06]" />

            <div className="pt-28 pb-28 lg:pt-32 lg:pb-36 px-6 md:px-12 lg:px-20 relative z-10">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.18, margin: '0px 0px -80px 0px' }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-4xl md:text-5xl font-black mb-4 text-white">
                            Let's Create <span className="text-mustard-gold">Magic</span>
                        </h1>
                        <p className="text-white/60 text-lg mb-8 leading-relaxed">
                            Ready to plan an unforgettable event? Reach out to us for a bespoke consultation.
                            We are here to turn your vision into reality.
                        </p>

                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="bg-mustard-gold/10 p-3 rounded-xl text-mustard-gold">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white">Email Us</h4>
                                    <a href="mailto:info@crystaleventsie.com" className="text-white/60 hover:text-mustard-gold transition-colors duration-300">info@crystaleventsie.com</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-mustard-gold/10 p-3 rounded-xl text-mustard-gold">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white">Call Us</h4>
                                    <p className="text-white/60">Ireland: <a href="tel:+353892331060" className="hover:text-mustard-gold transition-colors duration-300">+353 892331060</a>, <a href="tel:+353894173337" className="hover:text-mustard-gold transition-colors duration-300">+353 894173337</a></p>
                                    <p className="text-white/60">UK: <a href="tel:+447436586579" className="hover:text-mustard-gold transition-colors duration-300">+44 7436586579</a></p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-mustard-gold/10 p-3 rounded-xl text-mustard-gold">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-white">Visit Us</h4>
                                    <p className="text-white/60">Ballinasloe, Galway, Ireland</p>
                                    <p className="text-white/60">Redhill, London, UK</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.18, margin: '0px 0px -80px 0px' }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="glass-card p-5 md:p-8 rounded-2xl"
                    >
                        {status === 'success' ? (
                            <div className="text-center py-12">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-green/20 text-emerald-green mb-4">
                                    <Send size={32} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-white">Message Sent!</h3>
                                <p className="text-white/60">
                                    Thank you for contacting us. We will get back to you shortly.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="mt-8 text-mustard-gold font-bold hover:underline"
                                >
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-widest text-white/50 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-mustard-gold transition-colors text-white placeholder-white/20"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-widest text-white/50 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-mustard-gold transition-colors text-white placeholder-white/20"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-widest text-white/50 mb-2">
                                        Mobile Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-mustard-gold transition-colors text-white placeholder-white/20"
                                        placeholder="+353 89 1234567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-widest text-white/50 mb-2">
                                        Service Interested In
                                    </label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-mustard-gold transition-colors text-white"
                                    >
                                        <option value="">Select a Service (Optional)</option>
                                        {services.map((service) => (
                                            <option key={service.id} value={service.id}>
                                                {service.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-widest text-white/50 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="3"
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-mustard-gold transition-colors text-white placeholder-white/20"
                                        placeholder="Tell us about the event..."
                                    ></textarea>
                                </div>

                                {status === 'error' && (
                                    <p className="text-red-400 text-sm">{errorMessage}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'submitting'}
                                    className="w-full bg-mustard-gold text-deep-teal font-bold uppercase tracking-widest py-3 rounded-full hover:brightness-110 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(238,192,89,0.25)]"
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" /> Sending...
                                        </>
                                    ) : (
                                        'Send Message'
                                    )}
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
        </>
    );
};

export default Contact;
