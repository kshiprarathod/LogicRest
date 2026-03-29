import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Building2,
  ChevronRight,
  Droplet,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  const featureCards = [
    {
      icon: BarChart3,
      title: 'Live Plant Intelligence',
      desc: 'Track BOD, COD, flow, and turbidity in real-time with predictive behavior flags for operational spikes.',
      image:
        'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
    },
    {
      icon: Zap,
      title: 'Automation + AI Recommendations',
      desc: 'Get instant recommendations on chemical dosing, aeration cycles, and energy-efficient treatment windows.',
      image:
        'https://images.unsplash.com/photo-1581091870622-2f2de7a0748f?auto=format&fit=crop&w=1200&q=80'
    },
    {
      icon: Shield,
      title: 'Compliance Confidence',
      desc: 'Never miss compliance checkpoints with alert sequencing, smart escalations, and report-ready summaries.',
      image:
        'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80'
    }
  ];

  const sectors = [
    {
      icon: Building2,
      title: 'Municipal Utilities',
      desc: 'Coordinate multi-site treatment plants with one central command view.'
    },
    {
      icon: Users,
      title: 'Residential Campuses',
      desc: 'Keep apartment and township plants clean, compliant, and efficient.'
    },
    {
      icon: Sparkles,
      title: 'Industrial Estates',
      desc: 'Manage variable industrial loads with adaptive quality monitoring.'
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 right-0 h-[26rem] w-[26rem] rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute top-60 -left-24 h-[20rem] w-[20rem] rounded-full bg-blue-400/15 blur-3xl" />
      </div>

      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 p-2 text-white shadow-lg shadow-cyan-200">
              <Droplet className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Reacto</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate('/login')}
              className="rounded-xl px-4 py-2 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/login')}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 font-semibold text-white shadow-md shadow-blue-300 transition hover:scale-[1.02]"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-20">
        <div className="reveal-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Built For Future-Ready Utilities
          </p>
          <h2 className="text-5xl font-bold leading-[1.05] text-slate-900 md:text-6xl">
            Smart STP Monitoring
            <span className="block bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">
              with a Modern Control Experience
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-slate-600">
            Move from reactive treatment to proactive operations. Reacto turns noisy plant
            data into clear decisions, faster compliance action, and smoother performance.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/login')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-500 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-300 transition hover:-translate-y-0.5"
            >
              Start Free Demo <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="rounded-xl border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition hover:bg-white"
            >
              Watch Walkthrough
            </button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 text-left">
            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold text-slate-900">99.8%</p>
              <p className="text-sm text-slate-500">System Uptime</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold text-slate-900">234+</p>
              <p className="text-sm text-slate-500">Plants Connected</p>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <p className="text-2xl font-bold text-slate-900">125K</p>
              <p className="text-sm text-slate-500">MLD Tracked</p>
            </div>
          </div>
        </div>

        <div className="reveal-up delay-1">
          <div className="surface-panel overflow-hidden rounded-3xl p-4">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=1200&q=80"
                alt="Operations team monitoring treatment dashboards"
                className="h-80 w-full object-cover transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
                    Live Status
                  </p>
                  <h3 className="text-2xl font-bold text-white">Command Center</h3>
                </div>
                <div className="rounded-xl bg-white/20 p-2 backdrop-blur-sm">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-3">
                <p className="text-xs font-semibold text-cyan-700">Alerts Today</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">14</p>
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                <p className="text-xs font-semibold text-emerald-700">Treatment Efficiency</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">92%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-10 text-center reveal-up delay-1">
          <h3 className="text-3xl font-bold text-slate-900 md:text-4xl">Interactive Intelligence Layer</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Built for operators who need depth without complexity. Every card highlights what matters now.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featureCards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`group surface-panel reveal-up rounded-3xl p-4 transition-all hover:-translate-y-1 ${
                  idx === 1 ? 'delay-1' : idx === 2 ? 'delay-2' : ''
                }`}
              >
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-44 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mt-4">
                  <div className="mb-3 inline-flex rounded-lg bg-blue-100 p-2 text-blue-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="reveal-up delay-2 rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-cyan-700 p-10 text-white shadow-2xl shadow-slate-400/30">
          <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
            <div>
              <p className="text-4xl font-bold">156+</p>
              <p className="mt-1 text-sm text-cyan-100">Active Clients</p>
            </div>
            <div>
              <p className="text-4xl font-bold">2.3M</p>
              <p className="mt-1 text-sm text-cyan-100">Sensor Points / Day</p>
            </div>
            <div>
              <p className="text-4xl font-bold">125K</p>
              <p className="mt-1 text-sm text-cyan-100">MLD Water Tracked</p>
            </div>
            <div>
              <p className="text-4xl font-bold">99.8%</p>
              <p className="mt-1 text-sm text-cyan-100">Platform Reliability</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-9 text-center reveal-up delay-1">
          <h3 className="text-3xl font-bold text-slate-900 md:text-4xl">Designed for Every Scale</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Flexible controls for municipal, residential, and industrial treatment models.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {sectors.map((item, i) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className={`glass-card reveal-up rounded-2xl p-6 text-center ${
                  i === 1 ? 'delay-1' : i === 2 ? 'delay-2' : ''
                }`}
              >
                <div className="mx-auto mb-3 inline-flex rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 p-3 text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-cyan-600 to-emerald-500 px-6 py-14 text-center text-white shadow-2xl shadow-cyan-300/40 md:px-12">
          <h2 className="text-3xl font-bold md:text-4xl">Ready to transform your STP operations?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-cyan-50">
            Launch a live demo and see your data flow through a beautiful, decision-ready dashboard in minutes.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3 font-bold text-blue-700 transition hover:bg-cyan-50"
          >
            Start Your Free Trial <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-950 py-12 text-slate-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-white">Product</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-white">Company</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-white">Resources</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">API Docs</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-white">Legal</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-sm text-slate-500">
              © 2026 Reacto Platform. All rights reserved. Built for smarter water treatment systems.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
