import { MaterialCard, MaterialCardContent, MaterialCardHeader, MaterialCardTitle } from "@/components/ui/material-card";
import { MaterialButton } from "@/components/ui/material-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Linkedin, Calendar, Building2, X } from "lucide-react";
import { useState } from "react";

const RECIPIENT_EMAIL = "kamleshfatania24@gmail.com";

// Email provider configs
const EMAIL_PROVIDERS = [
  {
    id: "gmail",
    name: "Gmail",
    icon: "https://www.google.com/favicon.ico",
    color: "#EA4335",
    buildUrl: (to: string, subject: string, body: string) =>
      `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  },
  {
    id: "outlook",
    name: "Outlook",
    icon: "https://outlook.live.com/favicon.ico",
    color: "#0078D4",
    buildUrl: (to: string, subject: string, body: string) =>
      `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  },
  {
    id: "hotmail",
    name: "Hotmail",
    icon: "https://outlook.live.com/favicon.ico",
    color: "#0078D4",
    buildUrl: (to: string, subject: string, body: string) =>
      `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  },
  {
    id: "yahoo",
    name: "Yahoo Mail",
    icon: "https://www.yahoo.com/favicon.ico",
    color: "#6001D2",
    buildUrl: (to: string, subject: string, body: string) =>
      `https://compose.mail.yahoo.com/?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [showProviderModal, setShowProviderModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowProviderModal(true);
  };

  const handleProviderSelect = (provider: typeof EMAIL_PROVIDERS[0]) => {
    const subject = formData.company
      ? `Enquiry from ${formData.name} (${formData.company})`
      : `Enquiry from ${formData.name}`;
    const body = `Hi Kamlesh,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}${formData.company ? `\n${formData.company}` : ''}`;
    const url = provider.buildUrl(RECIPIENT_EMAIL, subject, body);
    window.open(url, "_blank", "noopener,noreferrer");
    setShowProviderModal(false);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const contactInfo = [
    {
      icon: Building2,
      label: "Current Position",
      value: "Senior Joint Manager – Purchase",
      subtitle: "Dabur India Limited, Ghaziabad",
      link: null
    },
    {
      icon: Mail,
      label: "Email",
      value: RECIPIENT_EMAIL,
      subtitle: "Available for procurement consulting",
      link: null,
      isEmail: true
    },
    {
      icon: Phone,
      label: "Contact",
      value: "+91 98XXX XXXXX",
      subtitle: "Available for business discussions",
      link: "tel:+919800000000"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ghaziabad, Uttar Pradesh, India",
      subtitle: "Available for global projects",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn Profile",
      href: "https://linkedin.com/in/kamleshfatania",
      color: "text-blue-600",
      description: "Professional network and experience"
    },
    {
      icon: Building2,
      label: "Company Profile",
      href: "https://www.dabur.com",
      color: "text-primary",
      description: "Learn about Dabur India Limited"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="material-headline-3 text-foreground mb-4">Let's Connect</h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="material-body-1 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to optimize your procurement operations? I'd love to discuss how my 31+ years of
              experience in strategic sourcing, supply chain management, and operational excellence
              can help transform your business.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <MaterialCard elevation={3} className="animate-slide-in-left hover-lift">
              <MaterialCardHeader>
                <MaterialCardTitle>Send a Message</MaterialCardTitle>
              </MaterialCardHeader>
              <MaterialCardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="material-body-2 font-medium text-foreground">
                        Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="material-transition focus:ring-primary"
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="material-body-2 font-medium text-foreground">
                        Email *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="material-transition focus:ring-primary"
                        placeholder="your.email@company.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="material-body-2 font-medium text-foreground">
                      Company
                    </label>
                    <Input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="material-transition focus:ring-primary"
                      placeholder="Your company name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="material-body-2 font-medium text-foreground">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className="material-transition focus:ring-primary resize-none"
                      placeholder="Describe your procurement challenges, project requirements, or how I can help optimize your supply chain..."
                    />
                  </div>

                  <MaterialButton type="submit" className="w-full hover-lift" size="lg">
                    Send Message
                  </MaterialButton>
                </form>
              </MaterialCardContent>
            </MaterialCard>

            {/* Contact Information */}
            <div className="space-y-8 animate-slide-in-right">
              {/* Contact Details */}
              <MaterialCard elevation={2} className="hover-lift">
                <MaterialCardHeader>
                  <MaterialCardTitle>Professional Information</MaterialCardTitle>
                </MaterialCardHeader>
                <MaterialCardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start space-x-4 animate-fade-in stagger-animation" style={{ '--stagger': index } as React.CSSProperties}>
                      <div className="p-3 bg-primary/10 rounded-lg float-animation" style={{ animationDelay: `${index * 0.3}s` }}>
                        <info.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="material-body-2 text-muted-foreground">{info.label}</div>
                        {(info as any).isEmail ? (
                          <button
                            onClick={() => setShowProviderModal(true)}
                            className="material-headline-6 text-foreground hover:text-primary material-transition text-left underline-offset-4 hover:underline"
                          >
                            {info.value}
                          </button>
                        ) : info.link ? (
                          <a
                            href={info.link}
                            className="material-headline-6 text-foreground hover:text-primary material-transition"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="material-headline-6 text-foreground">{info.value}</div>
                        )}
                        {info.subtitle && (
                          <div className="material-body-2 text-muted-foreground text-sm mt-1">
                            {info.subtitle}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </MaterialCardContent>
              </MaterialCard>

              {/* Social Links */}
              <MaterialCard elevation={2} className="hover-lift">
                <MaterialCardHeader>
                  <MaterialCardTitle>Professional Links</MaterialCardTitle>
                </MaterialCardHeader>
                <MaterialCardContent>
                  <div className="grid gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-4 p-3 rounded-lg border border-border hover:bg-muted material-transition group animate-fade-in stagger-animation hover-lift"
                        style={{ '--stagger': index } as React.CSSProperties}
                      >
                        <social.icon className={`w-6 h-6 ${social.color} group-hover:scale-110 material-transition float-animation`} style={{ animationDelay: `${index * 0.5}s` }} />
                        <div className="flex-1">
                          <span className="material-headline-6 text-foreground group-hover:text-primary material-transition">
                            {social.label}
                          </span>
                          <div className="material-body-2 text-muted-foreground text-sm">
                            {social.description}
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </MaterialCardContent>
              </MaterialCard>

            </div>
          </div>
        </div>
      </div>

      {/* Email Provider Modal */}
      {showProviderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowProviderModal(false); }}
        >
          <div
            className="relative bg-background rounded-2xl shadow-2xl w-full max-w-sm p-8 animate-scale-in"
            style={{ border: "1px solid rgba(var(--primary-rgb), 0.2)" }}
          >
            {/* Close button */}
            <button
              onClick={() => setShowProviderModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-muted material-transition text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-1">Choose Email App</h3>
              <p className="text-sm text-muted-foreground">Select your preferred email provider to send the message</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {EMAIL_PROVIDERS.map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => handleProviderSelect(provider)}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border hover:border-primary/40 hover:bg-primary/5 material-transition group hover-lift"
                >
                  <img
                    src={provider.icon}
                    alt={provider.name}
                    className="w-8 h-8 rounded"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                  <span className="text-sm font-medium text-foreground group-hover:text-primary material-transition">
                    {provider.name}
                  </span>
                </button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center mt-4">
              Opens in a new tab with your message pre-filled
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;