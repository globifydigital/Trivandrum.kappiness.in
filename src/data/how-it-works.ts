import React from "react";
import { ClipboardList, CalendarDays, MonitorPlay, Users, Target, ShieldCheck } from "lucide-react";

export const howItWorksData = [
  {
    stepNumber: "01",
    illustration: React.createElement(ClipboardList, { className: "h-14 w-14 text-sage-600", strokeWidth: 1.5 }),
    title: "Choose What You Need Help With",
    description: "Select your concern from our list of areas. We'll help you find the right psychologist for your needs.",
    features: [
      { icon: React.createElement(Users), text: "Anxiety, Depression, Relationships & more" },
      { icon: React.createElement(Target), text: "Personalized matching" },
      { icon: React.createElement(ShieldCheck), text: "100% Confidential" },
    ],
  },
  {
    stepNumber: "02",
    illustration: React.createElement(CalendarDays, { className: "h-14 w-14 text-clay-500", strokeWidth: 1.5 }),
    title: "Pick Your Psychologist & Time",
    description: "Browse profiles, check availability and book a time that works best for you.",
    features: [
      { icon: React.createElement(Users), text: "Licensed & experienced psychologists" },
      { icon: React.createElement(CalendarDays), text: "Flexible timing options" },
      { icon: React.createElement(Target), text: "Same-day appointments available" },
    ],
  },
  {
    stepNumber: "03",
    illustration: React.createElement(MonitorPlay, { className: "h-14 w-14 text-ink-700", strokeWidth: 1.5 }),
    title: "Connect & Start Your Session",
    description: "Join your secure online session from the comfort of your home and start feeling better, one step at a time.",
    features: [
      { icon: React.createElement(MonitorPlay), text: "Secure video sessions" },
      { icon: React.createElement(ShieldCheck), text: "Private & encrypted platform" },
      { icon: React.createElement(Target), text: "Ongoing support every step of the way" },
    ],
  },
];
