import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  ShoppingBag, 
  LayoutGrid, 
  Shirt,
  Box
} from "lucide-react";
import { motion } from "framer-motion";

interface Category {
  id: string;
  name: string;
}

interface CategoriesSectionProps {
  categories: Category[];
}

/**
 * Matches icons to the new names you just set in Supabase
 */
const getCategoryIcon = (name: string = "") => {
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes("shoe rack")) return <LayoutGrid className="h-6 w-6" />;
  if (lowerName.includes("clothing hanger") || lowerName.includes("clothing")) return <Shirt className="h-6 w-6" />;
  if (lowerName.includes("double decker")) return <Box className="h-6 w-6" />;
  
  return <ShoppingBag className="h-6 w-6" />; 
};

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  // If database hasn't loaded yet, show nothing
  if (!categories || categories.length === 0) return null;

  return (
    <section className="container pb-14 md:pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true }}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Shop by Category</h2>
            <p className="text-muted-foreground text-sm mt-1">Find exactly what you need</p>
          </div>
          <Button variant="ghost" className="hover-scale text-white" asChild>
            <Link to="/products" className="flex items-center gap-1">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              className="w-full max-w-[200px]"
            >
              <Link
                to={`/products?category=${cat.id}`}
                className="group flex flex-col items-center gap-4 p-8 rounded-2xl border border-white/10 bg-card hover:border-primary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-16 w-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 transform group-hover:rotate-6">
                  {getCategoryIcon(cat.name)}
                </div>
                
                <span className="text-sm font-semibold text-center text-white group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
