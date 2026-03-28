import Layout from "@/components/layout/Layout";
import PageHero from "@/components/shared/PageHero";
import AboutSections from "@/components/shared/AboutSections";
import FeatureCard from "@/components/shared/FeatureCard";
import StatsCounter from "@/components/shared/StatsCounter";
import TestimonialCard from "@/components/shared/TestimonialCard";
import TeamMemberCard from "@/components/shared/TeamMemberCard";
import { Truck, Shield, Award, Headphones, Users, Package, Building2, Star, Target, Eye, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const brandSections = [
  {
    title: "Our Story",
    description:
      "Founded by Ismail, We are on a mission to provide smart, space-saving shoe storage solutions that are reliable, durable, and accessible for every home, shop, and showroom.",
    icon: <BookOpen className="h-6 w-6 text-primary" />,
  },
  {
    title: "Our Mission",
    description:
      "Deliver durable, high-capacity shoe racks with excellent service and value. We're committed to quality and customer satisfaction.",
    icon: <Target className="h-6 w-6 text-primary" />,
  },
  {
    title: "Our Vision",
    description:
      "Become a trusted storage solution brand across India. Our goal is to revolutionize the way people store their shoes .",
    icon: <Eye className="h-6 w-6 text-primary" />,
  },
];

const features = [
  { icon: Truck, title: "Fast Delivery", description: "Free shipping on single product orders with same day delivery across the bangalore." },
  { icon: Shield, title: "Secure Payment", description: "Safe handling and trusted service for all your orders and installations." },
  { icon: Award, title: "Quality Products", description: "Strong and durable shoe racks designed for long-term use." },
  { icon: Headphones, title: "24/7 Support", description: "Our team is always ready to assist with product and order queries." },
];

const stats = [
  { icon: Users, value: 800, label: "Happy Customers" },
  { icon: Package, value: 25, label: "Product Models" },
  { icon: Building2, value: 20, label: "Branch Locations" },
  { icon: Star, value: 500, suffix: "+", label: "Positive Feedback" },
];

const testimonials = [
  { name: "Faraz", role: "Shop Owner", content: "Amazing quality and super fast delivery! I've been shopping here for months and every order has exceeded my expectations.", rating: 5 },
  { name: "Sarah", role: "Regular Customer", content: "The customer support team is incredibly helpful. They resolved my issue within minutes. Highly recommended!", rating: 5 },
  { name: "Rufus Sam", role: "Business Buyer", content: "Great selection of products at competitive prices. The website is easy to navigate and checkout was smooth.", rating: 4 },
  { name: "Imran", role: "Retail Customer", content: "I love the quality of products here. Returns are hassle-free and the team genuinely cares about customer satisfaction.", rating: 5 },
];

const team = [
  { name: "Ismail", role: "Founder & CEO", bio: "Leading Dynamic Universal Marketing with a focus on quality and practical storage solutions." },
  { name: "Shahid", role: "Head of Operations", bio: "Ensures smooth delivery, installation, and daily operations across branches." },
  { name: "Sardik", role: "Lead Developer", bio: "Handles system management and ensures smooth workflow for stock and updates." },
  { name: "Nandhini", role: "Customer Success", bio: "Helps customers with product details, orders, and service queries." },
];

export default function About() {
  return (
    <Layout>
      <PageHero
        badge="About Us"
        title="The Story Behind Dynamic Universal Marketing"
        subtitle="We are on a mission to provide smart, space-saving shoe storage solutions that are reliable, durable, and accessible for every home, shop, and showroom."
      />

      {/* Brand Story */}
      <section className="container py-14 md:py-20">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Who We Are</h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">Learn about our journey, what drives us, and where we're headed.</p>
        </motion.div>
        <AboutSections sections={brandSections} />
      </section>

      {/* Why Choose Us */}
      <section className="bg-secondary/30">
        <div className="container py-14 md:py-20">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Why Choose Us</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">Here's what sets us apart from the rest.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container py-14 md:py-20">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Our Numbers Speak</h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">Milestones that reflect our growth and your trust.</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 rounded-2xl border bg-card p-6 md:p-10">
          {stats.map((s, i) => (
            <StatsCounter key={s.label} {...s} index={i} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/30">
        <div className="container py-14 md:py-20">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">What Our Customers Say</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">Real reviews from real shoppers.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="container py-14 md:py-20">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Meet Our Team</h2>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">The people behind your shopping experience.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <TeamMemberCard key={m.name} {...m} index={i} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
