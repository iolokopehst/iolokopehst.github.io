import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Github, Mail, Phone, Server, Gauge, Wifi, Network, Globe, HardDrive, ChevronRight, ExternalLink, Shield, Zap, Settings, Check, Play, Star, Award, ArrowUp, Linkedin, Twitter, MapPin, Calendar, Code } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Initialize EmailJS
emailjs.init('80p9ZwrIS_p8vMnZx');

const PortfolioWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formValidation, setFormValidation] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      id: 'system-admin',
      icon: <Server className="w-8 h-8" />,
      title: "System Administration Support",
      shortDesc: "Comprehensive system administration and IT infrastructure management.",
      fullDesc: "Professional system administration services to keep your IT infrastructure running smoothly. From user management to security configurations, I ensure your systems are optimized, secure, and reliable.",
      capabilities: [
        "Active Directory management and user provisioning",
        "System monitoring and performance optimization",
        "Security policy implementation and compliance",
        "Backup and disaster recovery solutions",
        "Patch management and system updates",
        "Remote administration and support"
      ],
      technologies: ["Windows Server", "Active Directory", "PowerShell", "Group Policy", "Azure AD"]
    },
    {
      id: 'pc-optimization',
      icon: <Gauge className="w-8 h-8" />,
      title: "PC Optimization & Cleanup",
      shortDesc: "Transform slow computers into fast, responsive machines.",
      fullDesc: "Is your computer running slow? I provide comprehensive PC optimization services to restore performance and extend the life of your hardware. From removing bloatware to optimizing startup processes, I'll get your system running like new.",
      capabilities: [
        "Malware and virus removal",
        "Startup process optimization",
        "Disk cleanup and defragmentation",
        "Registry optimization and repair",
        "Hardware upgrade recommendations",
        "Performance benchmarking and tuning"
      ],
      technologies: ["Windows 10/11", "CCleaner", "Malwarebytes", "Performance Monitor", "Disk Management"]
    },
    {
      id: 'network-troubleshooting',
      icon: <Wifi className="w-8 h-8" />,
      title: "Network Troubleshooting",
      shortDesc: "Quickly diagnose and resolve network connectivity issues.",
      fullDesc: "Network problems can bring your business to a halt. I specialize in diagnosing and resolving network issues quickly and efficiently, minimizing downtime and ensuring reliable connectivity.",
      capabilities: [
        "Connectivity issue diagnosis and resolution",
        "Network performance analysis",
        "DNS and DHCP troubleshooting",
        "WiFi signal optimization",
        "VPN configuration and issues",
        "Network security assessment"
      ],
      technologies: ["TCP/IP", "Wireshark", "Network Analyzers", "Router Configuration", "VPN Protocols"]
    },
    {
      id: 'network-setup',
      icon: <Network className="w-8 h-8" />,
      title: "Network Setup & Configuration",
      shortDesc: "Design and implement reliable network infrastructure.",
      fullDesc: "Building a network from scratch or upgrading your existing infrastructure? I provide complete network setup and configuration services tailored to your business needs, ensuring security, scalability, and optimal performance.",
      capabilities: [
        "Router and switch configuration",
        "Wireless network setup and optimization",
        "VLAN implementation and management",
        "Firewall configuration and security rules",
        "Network documentation and diagrams",
        "Guest network and IoT device isolation"
      ],
      technologies: ["Cisco", "Ubiquiti", "pfSense", "VLANs", "Network Security", "QoS"]
    },
    {
      id: 'websites',
      icon: <Globe className="w-8 h-8" />,
      title: "Professional/Personal Websites",
      shortDesc: "Modern, responsive websites that make an impact.",
      fullDesc: "Your website is often the first impression customers have of your business. I create professional, modern websites that are fast, secure, and optimized for search engines. Whether you need a personal portfolio or business site, I deliver quality results.",
      capabilities: [
        "Custom responsive web design",
        "Content management systems (WordPress, custom)",
        "E-commerce solutions",
        "SEO optimization",
        "Performance optimization and caching",
        "Ongoing maintenance and updates"
      ],
      technologies: ["React", "HTML/CSS/JavaScript", "WordPress", "Node.js", "Tailwind CSS", "GitHub Pages"]
    },
    {
      id: 'windows-server',
      icon: <HardDrive className="w-8 h-8" />,
      title: "Windows Server Services",
      shortDesc: "Expert Windows Server deployment and management.",
      fullDesc: "Windows Server is the backbone of many business operations. I provide expert installation, configuration, and management of Windows Server environments, ensuring reliability, security, and optimal performance for your organization.",
      capabilities: [
        "Windows Server installation and configuration",
        "Domain controller setup and management",
        "File server and storage management",
        "Remote Desktop Services (RDS)",
        "Hyper-V virtualization",
        "Server backup and disaster recovery"
      ],
      technologies: ["Windows Server 2016/2019/2022", "Active Directory", "DNS/DHCP", "Hyper-V", "PowerShell", "IIS"]
    }
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with product catalog, shopping cart, and payment integration.",
      image: "https://via.placeholder.com/400x300?text=E-Commerce+Platform",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://github.com/iolokopehst",
      featured: true
    },
    {
      id: 2,
      title: "Corporate Website",
      description: "Responsive corporate website with CMS integration and SEO optimization.",
      image: "https://via.placeholder.com/400x300?text=Corporate+Website",
      technologies: ["React", "WordPress", "Tailwind CSS"],
      link: "https://github.com/iolokopehst",
      featured: true
    },
    {
      id: 3,
      title: "Portfolio Website",
      description: "Modern personal portfolio with smooth animations and dark theme.",
      image: "https://via.placeholder.com/400x300?text=Portfolio+Website",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      link: "https://github.com/iolokopehst",
      featured: false
    },
    {
      id: 4,
      title: "Business Dashboard",
      description: "Analytics dashboard with real-time data visualization and reporting.",
      image: "https://via.placeholder.com/400x300?text=Business+Dashboard",
      technologies: ["React", "Chart.js", "Node.js"],
      link: "https://github.com/iolokopehst",
      featured: true
    },
    {
      id: 5,
      title: "SaaS Application",
      description: "Software-as-a-Service platform with user authentication and subscription management.",
      image: "https://via.placeholder.com/400x300?text=SaaS+Application",
      technologies: ["React", "Node.js", "PostgreSQL"],
      link: "https://github.com/iolokopehst",
      featured: false
    },
    {
      id: 6,
      title: "Mobile App Landing Page",
      description: "Landing page for mobile application with app store links and feature showcase.",
      image: "https://via.placeholder.com/400x300?text=Mobile+App+Landing",
      technologies: ["React", "Tailwind CSS", "SEO"],
      link: "https://github.com/iolokopehst",
      featured: false
    }
  ];

  const youtubeVideos = [
    {
      id: 1,
      title: "Network Setup Guide",
      description: "Complete guide to setting up a secure home network",
      videoId: "dQw4w9WgXcQ"
    },
    {
      id: 2,
      title: "Windows Server Administration",
      description: "Advanced Windows Server configuration and management",
      videoId: "dQw4w9WgXcQ"
    },
    {
      id: 3,
      title: "PC Optimization Tips",
      description: "How to optimize your PC for maximum performance",
      videoId: "dQw4w9WgXcQ"
    },
    {
      id: 4,
      title: "Cybersecurity Best Practices",
      description: "Essential security tips to protect your business",
      videoId: "dQw4w9WgXcQ"
    }
  ];

  const pricingPackages = [
    {
      id: 1,
      name: "Starter",
      price: "$49",
      period: "per hour",
      description: "Perfect for individual consultations",
      features: [
        "1-hour consultation",
        "Basic troubleshooting",
        "Email support",
        "Advice and recommendations",
        "No long-term commitment"
      ],
      highlighted: false
    },
    {
      id: 2,
      name: "Professional",
      price: "$129",
      period: "per month",
      description: "Ideal for ongoing IT support",
      features: [
        "Unlimited support requests",
        "4-hour response time",
        "Remote and on-site services",
        "Monthly system reviews",
        "Priority support",
        "Quarterly maintenance reports"
      ],
      highlighted: true
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Custom",
      period: "contact for quote",
      description: "For larger organizations",
      features: [
        "24/7 dedicated support",
        "1-hour response time",
        "On-site and remote services",
        "Custom infrastructure setup",
        "Security assessments",
        "Dedicated account manager",
        "Customized solutions"
      ],
      highlighted: false
    }
  ];

  const skills = [
    { category: "System Administration", items: ["Active Directory", "Windows Server", "Azure AD", "Group Policy", "PowerShell"] },
    { category: "Network Management", items: ["Cisco", "Ubiquiti", "pfSense", "VLANs", "Firewalls"] },
    { category: "Web Development", items: ["React", "Node.js", "HTML/CSS/JavaScript", "Tailwind CSS", "WordPress"] },
    { category: "Security", items: ["Network Security", "Encryption", "Compliance", "Penetration Testing", "Backup Solutions"] },
    { category: "Tools & Software", items: ["Wireshark", "Malwarebytes", "CCleaner", "Git", "VS Code"] },
    { category: "Cloud Services", items: ["Azure", "AWS", "Cloud Backup", "Virtual Machines", "Cloud Storage"] }
  ];

  const statistics = [
    { label: "Systems Managed", value: "500+", icon: <Server className="w-8 h-8" /> },
    { label: "Projects Completed", value: "75+", icon: <Globe className="w-8 h-8" /> },
    { label: "Happy Clients", value: "120+", icon: <Star className="w-8 h-8" /> },
    { label: "Years Experience", value: "8+", icon: <Award className="w-8 h-8" /> }
  ];

  const faqs = [
    {
      id: 1,
      question: "What's your typical response time?",
      answer: "For urgent issues, I aim for 1-4 hours depending on the severity. Standard support requests are typically addressed within 24 hours. Emergency support is available for critical situations."
    },
    {
      id: 2,
      question: "Do you offer remote support?",
      answer: "Yes! I provide both remote and on-site support. Remote support is often faster for troubleshooting, while on-site services are available for hardware installation and complex setups."
    },
    {
      id: 3,
      question: "What payment methods do you accept?",
      answer: "I accept bank transfers, credit cards, PayPal, and other digital payment methods. Invoices are provided for all services, and payment terms can be discussed."
    },
    {
      id: 4,
      question: "Do you provide service contracts?",
      answer: "Absolutely! I offer flexible monthly or annual service contracts with different tiers. Custom contracts can be negotiated based on your specific needs."
    },
    {
      id: 5,
      question: "Are you available for emergency support?",
      answer: "Yes, emergency support is available. Contact me immediately for critical issues. Premium support packages include 24/7 availability."
    },
    {
      id: 6,
      question: "What about data security and confidentiality?",
      answer: "Data security is paramount. I follow industry best practices, maintain confidentiality agreements, and never store or share your data without consent."
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Tips for Network Security",
      excerpt: "Learn the fundamentals of securing your network infrastructure against common threats.",
      date: "2024-01-15",
      category: "Security",
      image: "https://via.placeholder.com/400x250?text=Network+Security",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "PC Running Slow? Here's What to Do",
      excerpt: "Troubleshooting guide to identify and fix common causes of slow computer performance.",
      date: "2024-01-10",
      category: "PC Optimization",
      image: "https://via.placeholder.com/400x250?text=PC+Performance",
      readTime: "7 min read"
    },
    {
      id: 3,
      title: "Windows Server Best Practices 2024",
      excerpt: "Updated best practices for managing and maintaining Windows Server environments.",
      date: "2024-01-05",
      category: "System Admin",
      image: "https://via.placeholder.com/400x250?text=Windows+Server",
      readTime: "8 min read"
    },
    {
      id: 4,
      title: "Getting Started with Cloud Services",
      excerpt: "An introduction to cloud infrastructure and how it can benefit your business.",
      date: "2023-12-28",
      category: "Cloud",
      image: "https://via.placeholder.com/400x250?text=Cloud+Services",
      readTime: "6 min read"
    },
    {
      id: 5,
      title: "VPN Configuration for Remote Workers",
      excerpt: "Step-by-step guide to setting up a secure VPN for your remote team.",
      date: "2023-12-20",
      category: "Network",
      image: "https://via.placeholder.com/400x250?text=VPN+Setup",
      readTime: "6 min read"
    },
    {
      id: 6,
      title: "Web Development Trends in 2024",
      excerpt: "Exploring the latest technologies and methodologies shaping web development.",
      date: "2023-12-15",
      category: "Web Dev",
      image: "https://via.placeholder.com/400x250?text=Web+Development",
      readTime: "7 min read"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "John Smith",
      company: "Tech Startup Inc",
      role: "CEO",
      text: "Exceptional IT support and web development services. Transformed our infrastructure and built an amazing website.",
      rating: 5,
      image: "https://via.placeholder.com/100x100?text=JS"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      company: "Digital Solutions Ltd",
      role: "Operations Manager",
      text: "Professional, responsive, and incredibly knowledgeable. Solved our network issues in record time.",
      rating: 5,
      image: "https://via.placeholder.com/100x100?text=SJ"
    },
    {
      id: 3,
      name: "Michael Chen",
      company: "Enterprise Corp",
      role: "IT Director",
      text: "Outstanding system administration support. Our infrastructure is now secure and optimized.",
      rating: 5,
      image: "https://via.placeholder.com/100x100?text=MC"
    }
  ];

  const experience = [
    {
      id: 1,
      title: "Lead Front-end Developer",
      company: "Lesedi Tech and Renewable Solutions",
      period: "2024 - 2025",
      description: "Leading front-end development projects, mentoring junior developers, and implementing modern web technologies.",
      icon: <Code className="w-6 h-6" />
    },
    {
      id: 2,
      title: "Bachelor of Science in IT",
      company: "University",
      period: "2022 - 2024",
      description: "Completed comprehensive IT education with focus on systems and networking.",
      icon: <Award className="w-6 h-6" />
    },
    {
      id: 3,
      title: "Network Engineering & System Administration",
      company: "Self-Study & Professional Development",
      period: "Current",
      description: "Currently mastering advanced network engineering and system administration practices.",
      icon: <Server className="w-6 h-6" />
    }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: "Windows Server Setup Tutorial Series",
      category: "System Admin",
      description: "Comprehensive video tutorials on Windows Server configuration and management",
      type: "video",
      link: "https://youtube.com",
      featured: true
    },
    {
      id: 2,
      title: "Network Topology Project",
      category: "Network Engineering",
      description: "Complex network design implemented in Packet Tracer",
      type: "project",
      link: "#",
      featured: true
    },
    {
      id: 3,
      title: "E-Commerce Platform",
      category: "Website Creation",
      description: "Full-stack e-commerce website with payment integration",
      type: "website",
      link: "https://github.com/iolokopehst",
      featured: true
    },
    {
      id: 4,
      title: "Advanced Routing Configuration",
      category: "Network Engineering",
      description: "OSPF and BGP implementation in Packet Tracer",
      type: "project",
      link: "#",
      featured: false
    },
    {
      id: 5,
      title: "Active Directory Setup",
      category: "System Admin",
      description: "Complete AD configuration with user management",
      type: "video",
      link: "https://youtube.com",
      featured: false
    },
    {
      id: 6,
      title: "Corporate Website",
      category: "Website Creation",
      description: "Responsive corporate website with CMS",
      type: "website",
      link: "https://github.com/iolokopehst",
      featured: false
    }
  ];

  const validateForm = (data) => {
    const errors = {};
    if (!data.name.trim()) errors.name = 'Name is required';
    if (!data.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email format';
    if (!data.subject.trim()) errors.subject = 'Subject is required';
    if (!data.message.trim()) errors.message = 'Message is required';
    else if (data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters';
    return errors;
  };

  const handleFormChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formValidation[name]) {
      setFormValidation(prev => ({ ...prev, [name]: '' }));
    }
  }, [formValidation]);

  const handleFormSubmit = useCallback(async (e) => {
    e.preventDefault();
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFormValidation(errors);
      return;
    }
    setFormLoading(true);
    setFormError('');
    try {
      await emailjs.send('service_mt74f2l', 'template_hmn8lxr', {
        to_email: 'koloitshepo@gmail.com',
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email
      });
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormValidation({});
      setTimeout(() => setFormSubmitted(false), 3000);
    } catch (error) {
      console.error('Email send error:', error);
      setFormError('Failed to send message. Please try again or contact directly.');
    } finally {
      setFormLoading(false);
    }
  }, [formData]);

  const navigateToPage = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  // Loading Component
  const LoadingSpinner = () => (
    <div className="inline-block animate-spin">
      <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
    </div>
  );

  // About Me Page Component
  const AboutPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          About Me
        </h1>

        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 mb-12">
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Hello! I'm a passionate IT professional with over 8 years of experience in system administration, network management, and web development. My mission is to help businesses and individuals leverage technology to achieve their goals while maintaining security and reliability.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            I started my career in IT support and have evolved into a comprehensive IT solutions provider. I believe in taking the time to understand each client's unique needs and providing tailored solutions that make sense for their budget and goals.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            When I'm not solving IT problems or building websites, you can find me exploring new technologies, contributing to open-source projects, or sharing knowledge through tutorials and guides.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8">My Background</h2>
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">IT Support Specialist</h3>
                  <p className="text-gray-300">Started my career providing frontline IT support, helping users troubleshoot issues and maintain system health.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Network className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Network Administrator</h3>
                  <p className="text-gray-300">Progressed to managing complex network infrastructures, implementing security protocols, and optimizing network performance.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Globe className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Full-Stack Developer</h3>
                  <p className="text-gray-300">Expanded skills into web development, creating modern, responsive websites and applications for businesses of all sizes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8">Why Work With Me?</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-center mb-3">
                <Check className="w-6 h-6 text-purple-400 mr-3" />
                <h3 className="font-bold text-white">Problem Solver</h3>
              </div>
              <p className="text-gray-300 text-sm">I don't just fix issues; I find root causes and implement lasting solutions.</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-center mb-3">
                <Check className="w-6 h-6 text-purple-400 mr-3" />
                <h3 className="font-bold text-white">Communication</h3>
              </div>
              <p className="text-gray-300 text-sm">Complex technical concepts explained in simple, understandable terms.</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-center mb-3">
                <Check className="w-6 h-6 text-purple-400 mr-3" />
                <h3 className="font-bold text-white">Reliability</h3>
              </div>
              <p className="text-gray-300 text-sm">Consistent, dependable service you can count on when you need it most.</p>
            </div>

            <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <div className="flex items-center mb-3">
                <Check className="w-6 h-6 text-purple-400 mr-3" />
                <h3 className="font-bold text-white">Continuous Learning</h3>
              </div>
              <p className="text-gray-300 text-sm">Always staying updated with the latest technologies and best practices.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/30 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Let's Connect</h2>
          <p className="text-gray-300 mb-6">
            Whether you need IT support, a new website, or just want to chat about technology, I'd love to hear from you.
          </p>
          <button
            onClick={() => navigateToPage('contact')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );

  // HOME PAGE COMPONENT - ADD THIS SECTION
  const HomePage = () => (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
              IT Solutions & Support
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Professional IT services for businesses and individuals. System administration, network solutions, and web development.
            </p>
            <button
              onClick={() => navigateToPage('services')}
              className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
            >
              Explore Services
              <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <StatisticsSection />

      {/* Featured Services Preview */}
      <section className="py-20 px-4 bg-gray-900/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-gray-300 mb-12">Comprehensive IT solutions tailored to your needs</p>
          <button
            onClick={() => navigateToPage('services')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            View All Services
          </button>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-12 rounded-2xl border border-purple-500/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            Let's discuss your IT needs and find the perfect solution for your business.
          </p>
          <button
            onClick={() => navigateToPage('contact')}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Contact Me Today
          </button>
        </div>
      </section>
    </div>
  );

  // Services Overview Page
  const ServicesPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Services
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Click on any service to learn more about what I offer.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => navigateToPage(service.id)}
              className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20 cursor-pointer"
            >
              <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">{service.shortDesc}</p>
              <div className="flex items-center text-purple-400 text-sm font-semibold">
                Learn More
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Section */}
        <section className="py-20 px-4 bg-gray-900/50 rounded-2xl">
          <div className="max-w-6xl">
            <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Why Choose My Services
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Fast Response</h3>
                <p className="text-gray-300">Quick turnaround times and prompt communication to minimize downtime.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Reliable Solutions</h3>
                <p className="text-gray-300">Proven expertise and dependable service you can count on.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Customized Approach</h3>
                <p className="text-gray-300">Tailored solutions that fit your specific needs and budget.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );

  // Skills Page
  const SkillsPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Skills & Expertise
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Comprehensive technical expertise across multiple domains
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {skills.map((skillGroup, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20">
              <h3 className="text-xl font-bold text-purple-400 mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-purple-600/20 border border-purple-500/30 rounded-full text-sm text-purple-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // FAQ Page
  const FAQPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Frequently Asked Questions
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16">
          Find answers to common questions about my services
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details key={faq.id} className="group bg-gray-800/50 backdrop-blur-sm p-6 rounded-lg border border-purple-500/20 cursor-pointer hover:border-purple-500/50 transition-all duration-300">
              <summary className="flex items-center justify-between font-bold text-white">
                {faq.question}
                <ChevronRight className="w-5 h-5 group-open:rotate-90 transition-transform" />
              </summary>
              <p className="text-gray-300 mt-4">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );

  // Statistics Section Component
  const StatisticsSection = () => (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {statistics.map((stat, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 text-center hover:border-purple-500/50 transition-all duration-300">
              <div className="text-purple-400 flex justify-center mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Service Detail Page Component
  const ServiceDetailPage = ({ service }) => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <div className="text-purple-400 mr-4">{service.icon}</div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {service.title}
            </h1>
          </div>
          <p className="text-xl text-gray-300 leading-relaxed">{service.fullDesc}</p>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">What I Provide</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {service.capabilities.map((capability, index) => (
              <div key={index} className="flex items-start">
                <Check className="w-5 h-5 text-purple-400 mr-3 mt-1 flex-shrink-0" />
                <span className="text-gray-300">{capability}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Technologies & Tools</h2>
          <div className="flex flex-wrap gap-3">
            {service.technologies.map((tech, index) => (
              <span key={index} className="px-4 py-2 bg-purple-600/20 border border-purple-500/30 rounded-full text-purple-300 text-sm">
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/30">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-6">Let's discuss how I can help with your {service.title.toLowerCase()} needs.</p>
          <button onClick={() => navigateToPage('contact')} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            Contact Me
          </button>
        </div>
      </div>
    </div>
  );

  // Projects Page Component
  const ProjectsPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Featured Projects
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Explore some of the websites and applications I've created for clients and personal projects.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.map((project) => (
            <a key={project.id} href={project.link} target="_blank" rel="noopener noreferrer" className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <div className="relative overflow-hidden h-48 bg-gray-700">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                {project.featured && (
                  <div className="absolute top-3 right-3 bg-purple-600 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4" /> Featured
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-purple-600/20 border border-purple-500/30 rounded text-purple-300 text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center text-purple-400 text-sm font-semibold">
                  View Project
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );

  // YouTube Videos Page Component
  const YoutubeePage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          YouTube Tutorials
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Watch my latest tutorials and guides on IT solutions, system administration, and web development.
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          {youtubeVideos.map((video) => (
            <div key={video.id} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/50 transition-all duration-300">
              <div className="relative w-full bg-black pt-[56.25%]">
                <iframe className="absolute top-0 left-0 w-full h-full" src={`https://www.youtube.com/embed/${video.videoId}`} title={video.title} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{video.title}</h3>
                <p className="text-gray-300">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Pricing Page Component
  const PricingPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Pricing Plans
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Flexible pricing options tailored to your needs. All plans include professional support and quality service.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingPackages.map((pkg) => (
            <div key={pkg.id} className={`rounded-2xl p-8 transition-all duration-300 ${pkg.highlighted ? 'bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-2 border-purple-500 transform md:scale-105' : 'bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 hover:border-purple-500/50'}`}>
              {pkg.highlighted && (
                <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
              <p className="text-gray-300 text-sm mb-6">{pkg.description}</p>
              <div className="mb-8">
                <span className="text-5xl font-bold text-white">{pkg.price}</span>
                <span className="text-gray-400 ml-2">{pkg.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-purple-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => navigateToPage('contact')} className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${pkg.highlighted ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white' : 'bg-purple-600/20 border border-purple-500/30 text-purple-300 hover:bg-purple-600/30'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
        <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Custom Solutions</h3>
          <p className="text-gray-300 mb-6">
            Need something different? I offer custom packages tailored to your specific business requirements.
          </p>
          <button onClick={() => navigateToPage('contact')} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            Contact for Custom Quote
          </button>
        </div>
      </div>
    </div>
  );

  // Blog Page Component
  const BlogPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          IT Blog & Tutorials
        </h1>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-2xl mx-auto">
          Stay updated with the latest IT insights, tips, and best practices for security, optimization, and development.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <div key={post.id} className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-pointer">
              <div className="relative overflow-hidden h-40 bg-gray-700">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute top-3 left-3 bg-purple-600/80 px-3 py-1 rounded-full text-xs font-semibold">
                  {post.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Testimonials Section Component
  const TestimonialsSection = () => (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          What Clients Say
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role} at {testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
          <div className="text-center mb-8">
            <p className="text-gray-300 text-lg mb-4 italic">"{testimonials[currentTestimonial].text}"</p>
            <div className="flex items-center justify-center mb-4">
              <img src={testimonials[currentTestimonial].image} alt={testimonials[currentTestimonial].name} className="w-16 h-16 rounded-full mr-4" />
              <div className="text-left">
                <div className="font-bold text-white">{testimonials[currentTestimonial].name}</div>
                <div className="text-sm text-gray-400">{testimonials[currentTestimonial].role}</div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrentTestimonial(i)} className={`w-3 h-3 rounded-full transition-all ${i === currentTestimonial ? 'bg-purple-400 w-8' : 'bg-purple-600'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // Experience Section
  const ExperienceSection = () => (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Experience & Education</h2>
        <div className="space-y-8">
          {experience.map((item, index) => (
            <div key={item.id} className="relative">
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center border-2 border-purple-500">{item.icon}</div>
                  {index < experience.length - 1 && <div className="w-1 h-24 bg-purple-500/30 mt-4" />}
                </div>
                <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-purple-500/20 flex-1 mt-2">
                  <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                  <div className="flex items-center text-purple-400 mb-2"><MapPin className="w-4 h-4 mr-2" /><span>{item.company}</span></div>
                  <div className="flex items-center text-gray-400 text-sm mb-4"><Calendar className="w-4 h-4 mr-2" /><span>{item.period}</span></div>
                  <p className="text-gray-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Portfolio Section
  const PortfolioSection = () => {
    const categories = ['all', 'System Admin', 'Network Engineering', 'Website Creation'];
    const filteredItems = selectedCategory === 'all' ? portfolioItems : portfolioItems.filter(item => item.category === selectedCategory);
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Portfolio & Projects</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button key={category} onClick={() => setSelectedCategory(category)} className={`px-6 py-2 rounded-full font-semibold transition-all ${selectedCategory === category ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-800/50 border border-purple-500/30 text-purple-300 hover:border-purple-500/50'}`}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <a key={item.id} href={item.link} target="_blank" rel="noopener noreferrer" className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-purple-500/20 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                  {item.type === 'video' && <Play className="w-12 h-12 text-purple-400" />}
                  {item.type === 'project' && <Network className="w-12 h-12 text-purple-400" />}
                  {item.type === 'website' && <Globe className="w-12 h-12 text-purple-400" />}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{item.title}</h3>
                    {item.featured && <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />}
                  </div>
                  <p className="text-purple-400 text-sm mb-2">{item.category}</p>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // 404 Page
  const NotFoundPage = () => (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
          404
        </h1>
        <h2 className="text-3xl font-bold text-white mb-6">Page Not Found</h2>
        <p className="text-gray-300 mb-8 max-w-md">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <button onClick={() => navigateToPage('home')} className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
          Back to Home
        </button>
      </div>
    </div>
  );

  // Contact Page Component
  const ContactPage = () => (
    <div className="min-h-screen px-4 pt-24 pb-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Get In Touch
        </h1>
        <p className="text-xl text-gray-300 text-center mb-12">
          Have a project or question? Reach out using the form below or contact me directly.
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-purple-500/20">
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleFormChange} required className={`w-full px-4 py-2 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition-colors ${formValidation.name ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'}`} placeholder="Your name" disabled={formLoading} />
                {formValidation.name && <p className="text-red-400 text-sm mt-1">{formValidation.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleFormChange} required className={`w-full px-4 py-2 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition-colors ${formValidation.email ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'}`} placeholder="your@email.com" disabled={formLoading} />
                {formValidation.email && <p className="text-red-400 text-sm mt-1">{formValidation.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleFormChange} required className={`w-full px-4 py-2 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition-colors ${formValidation.subject ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'}`} placeholder="What's this about?" disabled={formLoading} />
                {formValidation.subject && <p className="text-red-400 text-sm mt-1">{formValidation.subject}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">Message</label>
                <textarea name="message" value={formData.message} onChange={handleFormChange} required rows="5" className={`w-full px-4 py-2 bg-gray-700/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition-colors resize-none ${formValidation.message ? 'border-red-500 focus:border-red-500' : 'border-purple-500/30 focus:border-purple-500'}`} placeholder="Your message here..." disabled={formLoading}></textarea>
                {formValidation.message && <p className="text-red-400 text-sm mt-1">{formValidation.message}</p>}
              </div>
              <button type="submit" disabled={formLoading} className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed">
                {formLoading ? 'Sending...' : formSubmitted ? 'Message Sent!' : 'Send Message'}
              </button>
              {formSubmitted && (<p className="text-green-400 text-sm text-center">Thank you for your message! I'll get back to you soon.</p>)}
              {formError && (<p className="text-red-400 text-sm text-center">{formError}</p>)}
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Other Ways to Reach Me</h2>
            <div className="space-y-6">
              <a href="mailto:koloitshepo@gmail.com" className="flex items-center gap-4 p-6 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 border border-purple-500/30 hover:border-purple-500/50 rounded-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-grow">
                  <div className="text-sm text-gray-400 mb-1">Email</div>
                  <div className="text-lg text-gray-200">koloitshepo@gmail.com</div>
                </div>
                <ExternalLink className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="tel:0671754056" className="flex items-center gap-4 p-6 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 border border-purple-500/30 hover:border-purple-500/50 rounded-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-grow">
                  <div className="text-sm text-gray-400 mb-1">Phone</div>
                  <div className="text-lg text-gray-200">067 175 4056</div>
                </div>
                <ExternalLink className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a href="https://github.com/iolokopehst" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-6 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 border border-purple-500/30 hover:border-purple-500/50 rounded-xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Github className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-grow">
                  <div className="text-sm text-gray-400 mb-1">GitHub</div>
                  <div className="text-lg text-gray-200">github.com/iolokopehst</div>
                </div>
                <ExternalLink className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <div className="pt-4 border-t border-purple-500/20">
                <h3 className="text-lg font-bold text-white mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center hover:bg-purple-600/40 transition-all">
                    <Linkedin className="w-6 h-6 text-purple-400" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center hover:bg-purple-600/40 transition-all">
                    <Twitter className="w-6 h-6 text-purple-400" />
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-8 bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-purple-500/20">
              <h3 className="text-lg font-bold text-white mb-4">Available for</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="flex items-center"><Check className="w-5 h-5 text-purple-400 mr-2" />One-time projects</li>
                <li className="flex items-center"><Check className="w-5 h-5 text-purple-400 mr-2" />Ongoing support</li>
                <li className="flex items-center"><Check className="w-5 h-5 text-purple-400 mr-2" />Emergency support</li>
                <li className="flex items-center"><Check className="w-5 h-5 text-purple-400 mr-2" />Remote & on-site</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPage = () => {
    if (currentPage === 'home') return <HomePage />;
    if (currentPage === 'about') return <AboutPage />;
    if (currentPage === 'services') return <ServicesPage />;
    if (currentPage === 'skills') return <SkillsPage />;
    if (currentPage === 'blog') return <BlogPage />;
    if (currentPage === 'projects') return <ProjectsPage />;
    if (currentPage === 'youtube') return <YoutubeePage />;
    if (currentPage === 'pricing') return <PricingPage />;
    if (currentPage === 'faq') return <FAQPage />;
    if (currentPage === 'contact') return <ContactPage />;
    const service = services.find(s => s.id === currentPage);
    if (service) return <ServiceDetailPage service={service} />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button onClick={() => navigateToPage('home')} className="flex-shrink-0 font-bold text-2xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer">
              IT Services
            </button>
            <div className="hidden md:flex space-x-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'skills', label: 'Skills' },
                { id: 'about', label: 'About' },
                { id: 'projects', label: 'Projects' },
                { id: 'blog', label: 'Blog' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'faq', label: 'FAQ' },
                { id: 'contact', label: 'Contact' }
              ].map(page => (
                <button key={page.id} onClick={() => navigateToPage(page.id)} className={`px-4 py-2 rounded-lg transition-colors duration-300 hover:text-purple-400 ${currentPage === page.id ? 'text-purple-400 bg-purple-600/20' : 'text-gray-300'}`}>
                  {page.label}
                </button>
              ))}
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'skills', label: 'Skills' },
                { id: 'about', label: 'About' },
                { id: 'projects', label: 'Projects' },
                { id: 'blog', label: 'Blog' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'faq', label: 'FAQ' },
                { id: 'contact', label: 'Contact' }
              ].map(page => (
                <button key={page.id} onClick={() => navigateToPage(page.id)} className="block w-full text-left px-3 py-2 text-gray-300 hover:text-purple-400 hover:bg-gray-800 rounded-md transition-colors">
                  {page.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {renderPage()}

      {showScrollTop && (
        <button onClick={scrollToTop} className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 animate-fadeIn z-40" aria-label="Scroll to top">
          <ArrowUp className="w-6 h-6" />
        </button>
      )}

      <footer className="bg-gray-900/80 backdrop-blur-sm py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 IT Services Portfolio. Professional solutions you can trust.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes gradient { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
        .animate-fadeIn { animation: fadeIn 1s ease-out; }
        .animate-gradient { background-size: 200% auto; animation: gradient 3s linear infinite; }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default PortfolioWebsite;