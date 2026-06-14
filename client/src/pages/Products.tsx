import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { useState } from "react";

const categories = ["casual", "formal", "accessories", "essentials", "others"] as const;

const categoryLabels: Record<string, string> = {
  casual: "休閒鞋",
  formal: "正式鞋",
  accessories: "飾品",
  essentials: "配件",
  others: "其它類",
};

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { data: allProducts, isLoading } = trpc.products.getAll.useQuery();
  const { data: categoryProducts } = selectedCategory
    ? trpc.products.getByCategory.useQuery({ category: selectedCategory })
    : { data: undefined };

  const products = selectedCategory ? categoryProducts : allProducts;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-accent text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-2">我們的產品</h1>
          <p className="text-white/90">探索 SoleVibe 完整的鞋履和配件系列</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 border border-border">
              <h2 className="font-bold text-lg mb-4">分類</h2>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded transition ${
                    selectedCategory === null
                      ? "bg-accent text-white"
                      : "hover:bg-muted"
                  }`}
                >
                  全部產品
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-4 py-2 rounded transition ${
                      selectedCategory === cat
                        ? "bg-accent text-white"
                        : "hover:bg-muted"
                    }`}
                  >
                    {categoryLabels[cat] || cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="h-80 bg-muted animate-pulse" />
                ))}
              </div>
            ) : products && products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                      <div className="aspect-square bg-muted overflow-hidden">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2 flex-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-accent">
                            ${(product.price / 100).toFixed(2)}
                          </span>
                          <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                            {categoryLabels[product.category] || product.category}
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg mb-4">
                  此分類暫無產品
                </p>
                <Button onClick={() => setSelectedCategory(null)}>
                  查看全部產品
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
