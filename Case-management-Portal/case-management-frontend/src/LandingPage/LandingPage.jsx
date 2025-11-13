


import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  FileText,
  Users2,
  CheckCircle2,
  ArrowRight,
  Star,
  ChevronRight,
  Calendar,
  Clock,
  ShieldCheck,
  Search
} from 'lucide-react';

const features = [
  {
    icon: <Briefcase className="h-8 w-8" />,
    title: 'Centralized Cases',
    desc: 'Manage all case files, notes, and deadlines from one dashboard.',
    color: 'text-indigo-500'
  },
  {
    icon: <FileText className="h-8 w-8" />,
    title: 'Document Management',
    desc: 'Upload, tag, and search documents with AI-powered indexing.',
    color: 'text-teal-500'
  },
  {
    icon: <Users2 className="h-8 w-8" />,
    title: 'Team Collaboration',
    desc: 'Real-time case updates and team communication tools.',
    color: 'text-blue-500'
  },
  {
    icon: <CheckCircle2 className="h-8 w-8" />,
    title: 'Smart Reminders',
    desc: 'Automated alerts for hearings and filing deadlines.',
    color: 'text-purple-500'
  },
  {
    icon: <Search className="h-8 w-8" />,
    title: 'Advanced Search',
    desc: 'Find any case detail instantly with natural language queries.',
    color: 'text-amber-500'
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: 'Bank-Grade Security',
    desc: 'End-to-end encryption and role-based access control.',
    color: 'text-green-500'
  }
];

const steps = [
  {
    icon: <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">1</div>,
    title: 'Sign Up in Seconds',
    desc: '30-second registration with instant access'
  },
  {
    icon: <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">2</div>,
    title: 'Import Your Cases',
    desc: 'Bulk upload or add cases individually'
  },
  {
    icon: <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">3</div>,
    title: 'Start Collaborating',
    desc: 'Invite team members and assign tasks'
  }
];

const testimonials = [
  {
    name: 'Adv. Meena Sharma',
    role: 'Senior Partner, Sharma & Associates',
    text: 'Reduced our case preparation time by 60% while improving accuracy.',
    rating: 5
  },
  {
    name: 'Rajiv Bansal',
    role: 'Managing Partner, Bansal Legal',
    text: 'The automated deadline system has saved us from multiple missed filings.',
    rating: 5
  },
  {
    name: 'Priya Khanna',
    role: 'Criminal Defense Attorney',
    text: 'Game-changing collaboration tools for our distributed team.',
    rating: 4
  }
];

const stats = [
  { value: '10,000+', label: 'Cases Managed' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Courts Integrated' },
  { value: '24/7', label: 'Support Available' }
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="font-sans text-gray-800 antialiased">
      {/* Modern Navbar */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="text-2xl font-bold text-indigo-600 flex items-center">
                  <Briefcase className="h-6 w-6 mr-2" />
                  CasePortal
                </div>
              </div>
              <div className="hidden md:block ml-10">
                <div className="flex space-x-8">
                  {['Features', 'Solutions', 'Pricing', 'Resources'].map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/register')}
                className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:shadow-md transition-all"
              >
                Get Started
              </button>
            </div>
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-indigo-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Gradient */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-900 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Modern Case Management <span className="text-blue-300">for Legal Professionals</span>
              </h1>
              <p className="text-lg text-blue-100 max-w-lg">
                Streamline your practice with AI-powered tools that save time, reduce errors, and keep your team synchronized.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/register')}
                  className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Start Free Trial
                </button>
                <button className="flex items-center text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
                  Watch Demo <ChevronRight className="ml-1 h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-xs font-bold">
                      {i}K+
                    </div>
                  ))}
                </div>
                <div className="text-sm text-blue-100">
                  Trusted by legal professionals worldwide
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-700/30 rounded-2xl shadow-2xl transform rotate-1"></div>
              <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/20 p-1">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-6">
                    <div className="text-sm font-medium text-blue-200">Recent Case Activity</div>
                    <div className="flex space-x-2">
                      <div className="h-3 w-3 rounded-full bg-green-400"></div>
                      <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                      <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {['Smith v. Jones', 'State v. Peterson', 'Doe Class Action'].map((caseName, i) => (
                      <div key={i} className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                        <div className="flex justify-between items-center">
                          <div className="font-medium">{caseName}</div>
                          <div className="text-xs text-blue-200 flex items-center">
                            <Clock className="h-3 w-3 mr-1" /> {['2d', '1w', '3d'][i]}
                          </div>
                        </div>
                        <div className="text-xs text-blue-300 mt-1 flex items-center">
                          <Calendar className="h-3 w-3 mr-1" /> Next hearing: {['May 15', 'May 18', 'May 22'][i]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logo Cloud */}
      <div className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold uppercase text-gray-500 tracking-wide">
            Trusted by leading firms
          </p>
          <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-6">
            {['Sharma & Co.', 'LegalEdge', 'Justice Partners', 'Bansal Associates', 'LexPrime', 'Counsel Hub'].map((firm, i) => (
              <div key={i} className="col-span-1 flex justify-center items-center">
                <div className="h-8 text-gray-700 font-medium">{firm}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything You Need in One Platform
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Designed by legal professionals to solve real workflow challenges
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <div key={i} className="pt-6">
                <div className={`flow-root bg-gray-50 rounded-lg px-6 pb-8 h-full hover:shadow-md transition-shadow ${feature.color}`}>
                  <div className="-mt-6">
                    <div>
                      <span className={`inline-flex items-center justify-center p-3 rounded-md shadow-lg ${feature.color}`}>
                        {feature.icon}
                      </span>
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-gray-900">{feature.title}</h3>
                    <p className="mt-5 text-base text-gray-600">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-extrabold">{stat.value}</div>
                <div className="mt-2 text-sm font-medium text-indigo-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Simple Implementation
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 lg:mx-auto">
              Get started in minutes, not days
            </p>
          </div>

          <div className="mt-16">
            <div className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-200"></div>
                  <div className="relative bg-white p-6 rounded-lg h-full">
                    <div className="flex items-center">
                      {step.icon}
                      <h3 className="ml-4 text-lg font-medium text-gray-900">{step.title}</h3>
                    </div>
                    <p className="mt-4 text-base text-gray-600">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Trusted by Legal Professionals
            </h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
              Don't just take our word for it
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="pt-6">
                <div className="flow-root bg-gray-50 rounded-lg px-6 pb-8 h-full">
                  <div className="-mt-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <blockquote>
                      <p className="text-base text-gray-600 italic">
                        "{testimonial.text}"
                      </p>
                    </blockquote>
                    <div className="mt-6">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 bg-indigo-500 rounded-full p-1">
                          <div className="h-10 w-10 rounded-full bg-indigo-300 flex items-center justify-center text-white font-bold">
                            {testimonial.name.charAt(0)}
                          </div>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{testimonial.name}</div>
                          <div className="text-sm text-gray-500">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to transform your practice?</span>
          </h2>
          <p className="mt-4 text-xl text-indigo-100 max-w-3xl mx-auto">
            Join thousands of legal professionals who trust CasePortal for their case management needs.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10 transition-all hover:shadow-lg"
            >
              Get Started Free
            </button>
          </div>
          <p className="mt-4 text-sm text-indigo-200">
            No credit card required • 14-day free trial
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Product
              </h3>
              <ul className="mt-4 space-y-4">
                {['Features', 'Solutions', 'Pricing', 'Releases'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-base text-gray-300 hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-4">
                {['About', 'Careers', 'Legal', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-base text-gray-300 hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-4">
                {['Blog', 'Help Center', 'Webinars', 'Tutorials'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-base text-gray-300 hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">
                Legal
              </h3>
              <ul className="mt-4 space-y-4">
                {['Privacy', 'Terms', 'Security', 'Compliance'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-base text-gray-300 hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} CasePortal. All rights reserved.
            </p>
            <div className="mt-4 md:mt-0 flex space-x-6">
              {['Facebook', 'Twitter', 'LinkedIn', 'YouTube'].map((social) => (
                <a key={social} href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">{social}</span>
                  <div className="h-6 w-6 bg-gray-700 rounded-full flex items-center justify-center">
                    {social.charAt(0)}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}