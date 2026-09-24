import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, Send, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_ACCESS_KEY_HERE", 
          subject: `New Lead from OmniStack Website - ${formData.service}`,
          from_name: "OmniStack Website",
          ...formData
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white dark:bg-[#050505] font-sans transition-colors duration-500 overflow-hidden relative">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[20%] w-96 h-96 bg-orange-400/20 dark:bg-orange-500/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[40%] left-[10%] w-80 h-80 bg-rose-400/20 dark:bg-rose-600/10 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-[100px] animate-blob [animation-delay:2s]"></div>
      </div>

      {/* --- HEADER SECTION --- */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16 text-center z-10">
        <div className="animate-fade-up opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-white/5 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase backdrop-blur-md shadow-sm dark:shadow-none transition-colors duration-300">
            <MessageSquare className="w-4 h-4" /> Let's Connect
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white tracking-tight mb-6 transition-colors duration-300">
            Ready to Build <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 bg-gradient-animate">
              Something Great?
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed transition-colors duration-300">
            Whether you need a scalable application, custom software, Instagram automation, or bulk messaging solutions, our team is ready to engineer your vision.
          </p>
        </div>
      </section>

      {/* --- MAIN CONTACT SECTION --- */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10">
          
          {/* LEFT: Contact Information */}
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-6 transition-colors duration-300 animate-fade-up opacity-0" style={{ animationDelay: '0.2s' }}>Get in Touch</h3>
            
            {/* Info Cards */}
            <div className="animate-fade-up opacity-0 flex items-start gap-5 p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a]/80 backdrop-blur-md hover:border-orange-500/50 transition-all shadow-md dark:shadow-none hover:-translate-y-1" style={{ animationDelay: '0.3s' }}>
              <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 flex items-center justify-center shrink-0 transition-colors duration-300">
                <Mail className="w-6 h-6 text-orange-600 dark:text-orange-500" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-900 dark:text-white font-bold mb-1 transition-colors duration-300">Email Us</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2 transition-colors duration-300">For general inquiries and project details.</p>
                <a href="mailto:hello@omnistack.in" className="text-orange-600 dark:text-orange-400 hover:text-orange-500 font-bold transition-colors">hello@omnistack.in</a>
              </div>
            </div>

            <div className="animate-fade-up opacity-0 flex items-start gap-5 p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a]/80 backdrop-blur-md hover:border-rose-500/50 transition-all shadow-md dark:shadow-none hover:-translate-y-1" style={{ animationDelay: '0.4s' }}>
              <div className="w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-100 dark:border-rose-500/20 flex items-center justify-center shrink-0 transition-colors duration-300">
                <Phone className="w-6 h-6 text-rose-600 dark:text-rose-500" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-900 dark:text-white font-bold mb-1 transition-colors duration-300">Call Us</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-2 transition-colors duration-300">Mon-Fri from 10am to 7pm.</p>
                <a href="tel:+918888888888" className="text-rose-600 dark:text-rose-400 hover:text-rose-500 font-bold transition-colors">+91 88888 88888</a>
              </div>
            </div>

            <div className="animate-fade-up opacity-0 flex items-start gap-5 p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a]/80 backdrop-blur-md hover:border-violet-500/50 transition-all shadow-md dark:shadow-none hover:-translate-y-1" style={{ animationDelay: '0.5s' }}>
              <div className="w-14 h-14 rounded-2xl bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/20 flex items-center justify-center shrink-0 transition-colors duration-300">
                <MapPin className="w-6 h-6 text-violet-600 dark:text-violet-500" />
              </div>
              <div className="pt-1">
                <h4 className="text-gray-900 dark:text-white font-bold mb-1 transition-colors duration-300">Location</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium transition-colors duration-300">Bhopal, Madhya Pradesh, India</p>
              </div>
            </div>

            {/* Calendly CTA */}
            <div className="animate-fade-up opacity-0 mt-8 p-8 rounded-3xl bg-gradient-to-br from-orange-500/10 to-rose-500/10 dark:from-orange-500/20 dark:to-rose-500/20 border border-orange-200/50 dark:border-orange-500/30 relative overflow-hidden shadow-lg transition-colors duration-300" style={{ animationDelay: '0.6s' }}>
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] dark:bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                <div>
                  <h4 className="text-gray-900 dark:text-white font-black text-xl mb-2 transition-colors duration-300">Prefer a direct chat?</h4>
                  <p className="text-gray-700 dark:text-gray-300 text-sm font-medium transition-colors duration-300">Book a 30-min discovery call with our technical leads.</p>
                </div>
                <a 
                  href="https://calendly.com/" 
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 px-6 py-3.5 rounded-full bg-orange-500 text-white dark:bg-white dark:text-gray-950 font-bold text-sm hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                >
                  <Calendar className="w-4 h-4" /> Book a Call
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="animate-fade-up opacity-0 p-8 md:p-10 rounded-[2.5rem] border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0a0a0a]/90 backdrop-blur-xl shadow-2xl transition-colors duration-300 relative" style={{ animationDelay: '0.4s' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-[50px] pointer-events-none"></div>
            <h3 className="text-3xl font-black text-gray-900 dark:text-white mb-8 transition-colors duration-300">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">Your Name *</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all font-medium"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">Email Address *</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all font-medium"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">Interested In *</label>
                <select 
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all appearance-none cursor-pointer font-medium"
                >
                  <option value="" disabled className="text-gray-400 dark:text-gray-600">Select a service...</option>
                  <option value="Website Development">Website Development</option>
                  <option value="App Development">App Development</option>
                  <option value="Custom Software">Custom Software / SaaS</option>
                  <option value="Bulk Messaging">Bulk Messaging (WhatsApp/SMS)</option>
                  <option value="Instagram Automation">Instagram Automation</option>
                  <option value="Lead Marketing">Lead Marketing & SEO</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 transition-colors duration-300">Project Details *</label>
                <textarea 
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-4 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all resize-none font-medium"
                  placeholder="Tell us about your project requirements..."
                ></textarea>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-xl border border-emerald-200 dark:border-emerald-500/20 transition-colors duration-300">
                  <CheckCircle className="w-5 h-5" />
                  <p className="text-sm font-bold">Message sent successfully! We'll get back to you soon.</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 p-4 rounded-xl border border-red-200 dark:border-red-500/20 transition-colors duration-300">
                  <AlertCircle className="w-5 h-5" />
                  <p className="text-sm font-bold">Something went wrong. Please try again or email us directly.</p>
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-black text-lg flex items-center justify-center gap-2 mt-4 transition-all duration-300 shadow-lg ${
                  isSubmitting 
                  ? 'bg-gray-200 text-gray-400 dark:bg-gray-800 dark:text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-orange-500 via-rose-500 to-violet-500 text-white hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]'
                }`}
              >
                {isSubmitting ? 'Sending Request...' : 'Send Request'} 
                {!isSubmitting && <Send className="w-5 h-5" />}
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
};

export default Contact;