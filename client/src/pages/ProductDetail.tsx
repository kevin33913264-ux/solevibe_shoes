import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link, useParams } from "wouter";
import { useState } from "react";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");

  const { data: product, isLoading } = trpc.products.getById.useQuery(
    { id: parseInt(id || "0") },
    { enabled: !!id }
  );

  const addToCartMutation = trpc.cart.addItem.useMutation({
    onSuccess: () => {
      toast.success("已加入購物車");
      setQuantity(1);
      setSelectedSize("");
    },
    onError: (error) => {
      toast.error(error.message || "加入購物車失敗");
    },
  });

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("請先登入");
      return;
    }

    if (!selectedSize) {
      toast.error("請選擇尺寸");
      return;
    }

    if (!product) return;

    addToCartMutation.mutate({
      productId: product.id,
      quantity,
      selectedSize,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-square bg-muted animate-pulse rounded-lg" />
            <div className="space-y-4">
              <div className="h-8 bg-muted animate-pulse rounded w-3/4" />
              <div className="h-6 bg-muted animate-pulse rounded w-1/2" />
              <div className="h-20 bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">產品未找到</h1>
          <Link href="/products">
            <Button>返回產品列表</Button>
          </Link>
        </div>
      </div>
    );
  }

  const sizes = product.sizes ? JSON.parse(product.sizes) : [];

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Back Button */}
        <Link href="/products" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          返回產品列表
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {product.name}
            </h1>

            <p className="text-muted-foreground text-lg mb-6">
              {product.description}
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-4xl font-bold text-accent">
                ${(product.price / 100).toFixed(2)}
              </span>
            </div>

            {/* Stock Status */}
            <div className="mb-8">
              {product.stock > 0 ? (
                <span className="text-green-600 font-semibold">
                  ✓ 有貨 ({product.stock} 件)
                </span>
              ) : (
                <span className="text-red-600 font-semibold">
                  ✗ 缺貨
                </span>
              )}
            </div>

            {/* Size Selection */}
            {sizes.length > 0 && (
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-3">
                  選擇尺寸
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {sizes.map((size: string) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 px-3 border rounded transition ${
                        selectedSize === size
                          ? "bg-accent text-white border-accent"
                          : "border-border hover:border-accent"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold mb-3">
                數量
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-border rounded hover:bg-muted transition"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 h-10 border border-border rounded text-center"
                  min="1"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-border rounded hover:bg-muted transition"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0 || addToCartMutation.isPending}
              className="w-full bg-accent hover:bg-accent/90 text-white mb-4"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {addToCartMutation.isPending ? "加入中..." : "加入購物車"}
            </Button>

            {!isAuthenticated && (
              <p className="text-center text-sm text-muted-foreground">
                需要登入才能購物
              </p>
            )}

            {/* Product Details */}
            <Card className="mt-8 p-6 bg-muted/50">
              <h3 className="font-semibold mb-4">產品詳情</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">分類</span>
                  <span className="font-medium">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">庫存</span>
                  <span className="font-medium">{product.stock} 件</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">可用尺寸</span>
                  <span className="font-medium">{sizes.join(", ")}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
