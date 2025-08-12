import React, { useState } from 'react';
import { useForm } from '@formspree/react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Github, Linkedin, Code } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [state, handleSubmit] = useForm("meoqpbzg"); // Replace with your Formspree form ID
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  React.useEffect(() => {
    if (state.succeeded) {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
        duration: 5000,
      });
      // Reset form after successful submission
      setFormData({ name: '', email: '', phone: '', message: '' });
    }
    if (state.errors) {
      toast({
        title: "Message Failed to Send",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
        duration: 5000,
      });
    }
  }, [state.succeeded, state.errors, toast]);

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "jinkalapushparaju@gmail.com",
      href: "mailto:jinkalapushparaju@gmail.com",
      color: "text-accent"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 94911 89013",
      href: "tel:+919491189013",
      color: "text-primary"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      href: "#",
      color: "text-success"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/JinkalaPushparaju",
      color: "hover:text-text-primary"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://linkedin.com/in/pushparaju-jinkala-100488292",
      color: "hover:text-blue-500"
    },
    {
      icon: Code,
      label: "LeetCode",
      href: "https://leetcode.com/u/Jinkalapushparaju/",
      color: "hover:text-orange-500"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Ready to collaborate? Let's discuss your next project or opportunity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="slide-in-left opacity-0" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold text-text-primary mb-6">Let's Connect!</h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                I'm always excited to discuss new opportunities, collaborate on interesting projects, 
                or simply chat about technology and innovation. Feel free to reach out through any 
                of the channels below.
              </p>

              {/* Contact Info Cards */}
              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 bg-gradient-card rounded-lg border border-border hover-lift group transition-all"
                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                  >
                    <div className={`p-3 bg-surface-light rounded-lg group-hover:scale-110 transition-transform`}>
                      <contact.icon className={contact.color} size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {contact.label}
                      </h4>
                      <p className="text-text-secondary">{contact.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="slide-in-left opacity-0" style={{ animationDelay: '0.8s' }}>
              <h4 className="text-lg font-bold text-text-primary mb-4">Connect on Social</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-gradient-card rounded-lg border border-border hover-lift group transition-all ${social.color}`}
                    title={social.label}
                  >
                    <social.icon size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Status */}
            <div className="slide-in-left opacity-0" style={{ animationDelay: '1s' }}>
              <div className="bg-gradient-card p-6 rounded-lg border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
                  <h4 className="font-bold text-text-primary">Available for Opportunities</h4>
                </div>
                <p className="text-text-secondary text-sm">
                  Currently seeking internships and entry-level positions in AI, Full Stack Development, 
                  and Software Engineering. Open to remote and on-site opportunities.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="slide-in-right opacity-0" style={{ animationDelay: '0.4s' }}>
            <div className="bg-gradient-card p-8 rounded-lg border border-border hover-lift">
              <h3 className="text-2xl font-bold text-text-primary mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full form-input"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full form-input"
                    placeholder="+91 12345 67890"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full form-input resize-none"
                    placeholder="Hey Pushparaju, I want to collaborate on..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover-lift"
                >
                  {state.submitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-text-primary border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-xs text-text-muted">
                  By submitting this form, you agree to be contacted regarding your inquiry.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Response Time Info */}
        <div className="mt-16 text-center slide-in-up opacity-0" style={{ animationDelay: '1.2s' }}>
          <div className="bg-gradient-card p-6 rounded-lg border border-border max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <CheckCircle className="text-success" size={24} />
              <h4 className="text-lg font-bold text-text-primary">Quick Response Guaranteed</h4>
            </div>
            <p className="text-text-secondary text-sm">
              I typically respond to all inquiries within 24 hours. For urgent matters, 
              feel free to reach out directly via phone or email.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;