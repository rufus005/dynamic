import { motion } from "framer-motion";
import FeatureCard from "@/components/shared/FeatureCard";
import { Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const features = [
  { icon: Truck, title: "Fast Delivery", description: "Free delivery and installation across Bangalore with quick turnaround times." },
  { icon: Shield, title: "Strong & Durable", description: "High-quality materials designed for long-lasting use and heavy load capacity." },
  { icon: RotateCcw, title: "Multiple Variants", description: "Available in 5 rack (30 pairs), 4 rack (24 pairs), 3 rack (18 pairs), and 2 rack (12 pairs)." },
  { icon: Headphones, title: "24/7 Support", description: "Dedicated support team to assist with product selection and service queries." },
];

export default function WhyChooseUsSection() {
  return (
    <section className="container py-14 md:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Why Choose Us</h2>
        <p className="text-muted-foreground text-sm max-w-xl mx-auto">Here's what sets us apart from the rest.</p>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, i) => (
          <FeatureCard key={f.title} {...f} index={i} />
        ))}
      </div>
    </section>
  );
}
