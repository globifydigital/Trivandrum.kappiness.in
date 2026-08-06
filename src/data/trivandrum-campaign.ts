import {
  MessageSquareQuote,
  Clock,
  CalendarDays,
  Globe,
  Lock,
  IndianRupee,
  Users,
  HelpCircle,
  MapPin,
  HeartHandshake
} from "lucide-react";
import KappinessMark from "@/components/icons/custom/KappinessMark";
import CoupleMark from "@/components/icons/custom/CoupleMark";
import ChildMark from "@/components/icons/custom/ChildMark";
import FamilyMark from "@/components/icons/custom/FamilyMark";

export const TRIVANDRUM_FAQS = [
  {
    icon: IndianRupee,
    question: "What is the cost of a session at Kappiness Trivandrum?",
    answer: "Our session fees depend on the specific therapy type and therapist specialization. Please contact us directly or request an appointment for detailed pricing info.",
  },
  {
    icon: HelpCircle,
    question: "Do I need a referral from a doctor to see a psychologist?",
    answer: "No, a doctor referral is not required. You can book an appointment directly with us for any mental health or counselling concerns.",
  },
  {
    icon: Lock,
    question: "Is everything I share with my therapist kept confidential?",
    answer: "Yes, confidentiality is a cornerstone of our practice. We follow strict professional ethics and clinical standards to ensure your sessions are completely private.",
  },
  {
    icon: Users,
    question: "Do you have female psychologists available?",
    answer: "Yes, we have qualified female psychologists on our team specializing in various fields of mental health and counselling.",
  },
  {
    icon: Clock,
    question: "How long is each therapy session?",
    answer: "Standard therapy sessions typically last 50 to 60 minutes, giving you ample time to discuss and process your thoughts.",
  },
  {
    icon: HeartHandshake,
    question: "Can I switch therapists if I am not comfortable?",
    answer: "Absolutely. We believe the therapeutic relationship is key. If you feel you need a different approach or specialist, we will happily facilitate a transition.",
  },
  {
    icon: Globe,
    question: "Do you offer sessions in Malayalam?",
    answer: "Yes! All our therapists in Trivandrum are fluent in Malayalam as well as English, ensuring you can express yourself comfortably.",
  },
  {
    icon: MapPin,
    question: "Where exactly is Kappiness located in Trivandrum?",
    answer: "We are located at Vazhuthacaud, Thiruvananthapuram (TC 16/233 EVRA 325 A, Eswaravilasam Road, Jagathy, Near Carmel Higher Secondary School).",
  },
  {
    icon: MessageSquareQuote,
    question: "What is the difference between a psychologist and a psychiatrist?",
    answer: "Psychiatrists are medical doctors who can prescribe medications. Psychologists and counsellors provide talk-based therapy and assessments without prescribing medication.",
  },
];

export const COUPLE_FAQS = [
  {
    icon: Users,
    question: "Do both partners need to attend couple counselling?",
    answer: "Ideally yes, as couple counselling is designed to work on the relationship dynamics between both partners. However, if one partner is hesitant, the other can start individually to explore relationship patterns.",
  },
  {
    icon: HelpCircle,
    question: "What if my partner is hesitant to attend therapy?",
    answer: "It is common for one partner to feel anxious or hesitant. We recommend discussing it as a collaborative attempt to improve communication rather than pointing blame. You can also start with a single consultation session.",
  },
  {
    icon: Lock,
    question: "Is everything we share kept confidential?",
    answer: "Yes, confidentiality is strictly maintained. We follow professional ethical standards. Details shared in couples sessions remain private between the couple and the therapist.",
  },
  {
    icon: MessageSquareQuote,
    question: "How many couples sessions will we need?",
    answer: "The number of sessions varies depending on the goals and issues. Some couples find clarity in 6-8 sessions, while others benefit from longer-term support to rebuild deep-seated trust.",
  },
];

export const CHILD_FAQS = [
  {
    icon: HelpCircle,
    question: "How do I know if my child needs to see a psychologist?",
    answer: "Signs include sudden drops in academic performance, extreme mood swings, social withdrawal, intense anxiety/fears, school refusal, or behavioral changes that disrupt daily family life.",
  },
  {
    icon: Users,
    question: "What happens in the first session for child therapy?",
    answer: "Typically, the therapist meets with the parents first to understand the developmental history, concerns, and goals. Afterward, the therapist meets the child using age-appropriate, friendly approaches.",
  },
  {
    icon: Lock,
    question: "Do parents need to be involved in the therapy sessions?",
    answer: "Yes, parental involvement is vital. While the child gets private space, therapists work closely with parents to share insights, recommend behavioral strategies, and improve home dynamics.",
  },
  {
    icon: MessageSquareQuote,
    question: "How long does a psychological or ADHD assessment take?",
    answer: "Assessments vary depending on the depth required. Generally, it involves 1-2 initial observation/testing sessions, followed by detailed scoring and a parent feedback session with a report.",
  },
];

export const DEPRESSION_ANXIETY_FAQS = [
  {
    icon: HelpCircle,
    question: "How do I know if I have clinical depression or just normal sadness?",
    answer: "Normal sadness is temporary and usually linked to a specific event. Clinical depression involves persistent low mood, loss of interest, fatigue, sleep changes, and feelings of worthlessness lasting more than two weeks.",
  },
  {
    icon: Users,
    question: "How does counselling help with anxiety and panic attacks?",
    answer: "Therapy helps you identify the triggers and negative thought patterns that fuel anxiety. You will learn practical physical relaxation tools, cognitive restructuring, and exposure techniques to manage panic in real-time.",
  },
  {
    icon: Lock,
    question: "Do you prescribe medication for anxiety or depression?",
    answer: "No, our psychologists provide talk-based therapy (CBT, mindfulness, etc.). If your condition requires medication, we can coordinate with our consultant psychiatrist or refer you to one.",
  },
  {
    icon: MessageSquareQuote,
    question: "How long does it take to feel better?",
    answer: "Many clients notice relief after 4-6 sessions as they learn initial coping strategies. Long-term healing depends on the severity and complexity of the concerns.",
  },
];

export const FAMILY_FAQS = [
  {
    icon: Users,
    question: "Who should attend family counselling sessions?",
    answer: "Typically, all members of the immediate family or those living in the household participate. However, the therapist may sometimes hold sessions with individual members or subsets (like parents only).",
  },
  {
    icon: HelpCircle,
    question: "What if one family member refuses to attend?",
    answer: "It is common for some members to resist therapy. We recommend starting sessions with the members who are willing. Changes made by participating members can still positively influence the family system.",
  },
  {
    icon: Lock,
    question: "Is family therapy confidential?",
    answer: "Yes, family therapy follows standard confidentiality rules. However, the therapist works to build trust with all members and will discuss how information is shared within the group setting.",
  },
  {
    icon: MessageSquareQuote,
    question: "How long does a family counselling session last?",
    answer: "Family sessions are typically 60 to 90 minutes. This allows sufficient time for all participating members to express their perspectives and work through relationship patterns.",
  },
];

export const TRIVANDRUM_SERVICES = [
  {
    id: "individual",
    icon: KappinessMark,
    title: "Individual Therapy",
    description: "One-on-one sessions for anxiety, depression, stress, OCD, trauma, and personal growth.",
    link: "/psychologist-trivandrum#booking-block",
  },
  {
    id: "couple",
    icon: CoupleMark,
    title: "Couple Counselling",
    description: "Therapy for couples navigating conflict, communication, or relationship concerns.",
    link: "/couple-counselling-trivandrum",
  },
  {
    id: "child",
    icon: ChildMark,
    title: "Child & Teen Psychology",
    description: "Assessment and therapy for children aged 5–17 and their families.",
    link: "/child-psychologist-trivandrum",
  },
  {
    id: "family",
    icon: FamilyMark,
    title: "Family Therapy",
    description: "Counselling for family conflict, parenting challenges, and communication breakdown.",
    link: "/family-counselling-trivandrum",
  },
  {
    id: "premarital",
    icon: CoupleMark,
    title: "Premarital Counselling",
    description: "Preparation sessions for couples planning marriage — building a strong foundation.",
    link: "/couple-counselling-trivandrum#booking",
  },
  {
    id: "assessment",
    icon: ChildMark,
    title: "Psychological Assessment",
    description: "Clinical assessment for ADHD, learning difficulties, and developmental concerns.",
    link: "/child-psychologist-trivandrum#booking",
  },
];

import { Coffee, ShieldCheck as ShieldCheckIcon } from "lucide-react";

export const TRIVANDRUM_WHY_KAPPINESS = [
  {
    icon: Coffee,
    title: "A Space That Feels Different",
    description: "Therapy in a café-style setting - not a clinical room. Our spaces are designed to feel comfortable, calm, and private.",
  },
  {
    icon: Globe,
    title: "Sessions in Malayalam",
    description: "All our therapists speak Malayalam fluently. You never have to explain yourself in a language that isn't yours.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Licensed & Experienced Therapists",
    description: "Every therapist at Kappiness holds a post-graduate clinical qualification. Your sessions are with professionals, not trainees.",
  },
  {
    icon: Lock,
    title: "Complete Confidentiality",
    description: "What you share stays with your therapist. We follow strict professional ethics and confidentiality standards.",
  },
];
