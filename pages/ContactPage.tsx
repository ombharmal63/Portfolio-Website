import React, { useState } from 'react';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center">
      <div className="text-center max-w-2xl mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1D1D1F] mb-6">Let's Create Together</h2>
        <p className="text-xl text-gray-500 font-light">
          Have a project in mind or just want to say hello? I'm always open to discussing new opportunities and creative ideas.
        </p>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        {/* Info Column */}
        <div className="space-y-10 order-2 md:order-1">
          <div>
            <h3 className="text-2xl font-serif mb-6 text-[#1D1D1F]">Contact Details</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-blue-600">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Email</p>
                  <a href="mailto:hello@lumina.design" className="text-lg text-[#1D1D1F] hover:text-blue-600 transition-colors">
                    hello@lumina.design
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-full shadow-sm text-blue-600">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Studio</p>
                  <p className="text-lg text-[#1D1D1F]">
                    123 Creative Avenue<br />
                    New York, NY 10012
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 bg-white border border-gray-100 shadow-sm rounded-lg">
            <h4 className="font-serif text-lg mb-2">Availability</h4>
            <p className="text-gray-500 font-light">
              Currently accepting new projects for Q4 2024. Reach out early to secure a spot in the schedule.
            </p>
          </div>
        </div>

        {/* Form Column */}
        <div className="order-1 md:order-2 bg-white p-8 md:p-10 shadow-lg rounded-2xl border border-gray-100">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                <ArrowRight size={32} className="-rotate-45" />
              </div>
              <h3 className="text-2xl font-bold text-[#1D1D1F] mb-2">Message Sent!</h3>
              <p className="text-gray-500">Thank you for reaching out. I'll get back to you within 24 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-blue-600 font-medium hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  className="w-full bg-[#F5F5F7] border border-transparent rounded-lg px-4 py-3 text-[#1D1D1F] focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  className="w-full bg-[#F5F5F7] border border-transparent rounded-lg px-4 py-3 text-[#1D1D1F] focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  className="w-full bg-[#F5F5F7] border border-transparent rounded-lg px-4 py-3 text-[#1D1D1F] focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300"
                  placeholder="Project Inquiry"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full bg-[#F5F5F7] border border-transparent rounded-lg px-4 py-3 text-[#1D1D1F] focus:bg-white focus:border-blue-600 focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-bold tracking-wide transition-all duration-300 ${
                  isSubmitting ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;