import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import type { Product } from "@shared/schema";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/collections`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
          
          {product.isNew && (
            <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              NEW ARRIVAL
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
            <span className="text-white font-medium flex items-center gap-2">
              View Details <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-1 mb-2">
             {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-3 h-3 fill-accent text-accent" />
             ))}
             <span className="text-xs text-muted-foreground ml-1">(4.9)</span>
          </div>
          <h3 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {product.description}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-bold text-primary">₹{product.price}</span>
            <span className="text-xs font-medium text-secondary uppercase tracking-wider bg-secondary/5 px-2 py-1 rounded">
              {product.category}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
