import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Link } from "wouter";
import { Trash2, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState } from "react";

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [cartTotal, setCartTotal] = useState(0);

  const { data: cartItems, isLoading, refetch } = trpc.cart.getItems.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const removeItemMutation = trpc.cart.removeItem.useMutation({
    onSuccess: () => {
      refetch();
      toast.success("已移除商品");
    },
  });

  const updateQuantityMutation = trpc.cart.updateQuantity.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  useEffect(() => {
    if (cartItems) {
      const total = cartItems.reduce((sum, item) => {
        return sum + (item.quantity * (item.productId || 0));
      }, 0);
      setCartTotal(total);
    }
  }, [cartItems]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">購物車</h1>
          <p className="text-muted-foreground mb-6">
            請登入以查看購物車
          </p>
          <a href="/api/oauth/login" className="inline-block">
            <Button>登入</Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/products" className="inline-flex items-center gap-2 text-accent hover:underline mb-4">
            <ArrowLeft className="w-4 h-4" />
            繼續購物
          </Link>
          <h1 className="text-3xl font-bold">購物車</h1>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">載入中...</p>
          </div>
        ) : !cartItems || cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-6">
              購物車是空的
            </p>
            <Link href="/products">
              <Button>開始購物</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id} className="p-4 flex gap-4">
                    <div className="w-24 h-24 bg-muted rounded overflow-hidden flex-shrink-0">
                      {/* Product image would go here */}
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        圖片
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">
                        產品 ID: {item.productId}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        尺寸: {item.selectedSize}
                      </p>

                      <div className="flex items-center gap-3 mb-3">
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              cartItemId: item.id,
                              quantity: Math.max(1, item.quantity - 1),
                            })
                          }
                          className="w-8 h-8 border border-border rounded hover:bg-muted transition"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantityMutation.mutate({
                              cartItemId: item.id,
                              quantity: Math.max(1, parseInt(e.target.value) || 1),
                            })
                          }
                          className="w-12 h-8 border border-border rounded text-center text-sm"
                          min="1"
                        />
                        <button
                          onClick={() =>
                            updateQuantityMutation.mutate({
                              cartItemId: item.id,
                              quantity: item.quantity + 1,
                            })
                          }
                          className="w-8 h-8 border border-border rounded hover:bg-muted transition"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <span className="font-bold">
                        ${(item.quantity * item.productId).toFixed(2)}
                      </span>
                      <button
                        onClick={() =>
                          removeItemMutation.mutate({ cartItemId: item.id })
                        }
                        className="text-destructive hover:text-destructive/80 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-20">
                <h2 className="font-bold text-lg mb-4">訂單摘要</h2>

                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">小計</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">運費</span>
                    <span className="text-green-600">免費</span>
                  </div>
                </div>

                <div className="flex justify-between mb-6 text-lg font-bold">
                  <span>總計</span>
                  <span className="text-accent">${cartTotal.toFixed(2)}</span>
                </div>

                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white mb-3">
                  結帳
                </Button>

                <Button size="lg" variant="outline" className="w-full">
                  繼續購物
                </Button>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
