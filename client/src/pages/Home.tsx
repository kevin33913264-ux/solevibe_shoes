import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { ShoppingCart, Truck, Shield, RotateCcw } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { data: featuredProducts, isLoading } = trpc.products.getFeatured.useQuery();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SV</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">SoleVibe</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link href="/products" className="text-sm font-medium text-foreground hover:text-accent transition">
              產品
            </Link>
            <Link href="/about" className="text-sm font-medium text-foreground hover:text-accent transition">
              關於
            </Link>
            <Link href="/contact" className="text-sm font-medium text-foreground hover:text-accent transition">
              聯絡
            </Link>

            <div className="flex items-center gap-3">
              <Link href="/cart" className="relative">
                <ShoppingCart className="w-5 h-5 text-foreground hover:text-accent transition" />
              </Link>

              {isAuthenticated ? (
                <Link href="/account" className="text-sm font-medium text-accent hover:underline">
                  帳戶
                </Link>
              ) : (
                <a href={getLoginUrl()} className="text-sm font-medium text-accent hover:underline">
                  登入
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-accent to-accent/80 text-white py-20 md:py-32">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              每一步都是風格
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8">
              發現 SoleVibe 的精選鞋履系列。從休閒到正式，我們提供最優質的鞋類和配件。
            </p>
            <div className="flex gap-4">
              <Link href="/products">
                <Button className="bg-white text-accent hover:bg-white/90">
                  開始購物
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="border-white text-white hover:bg-white/10">
                  了解更多
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">精選產品</h2>
            <p className="text-muted-foreground text-lg">
              探索我們最受歡迎的鞋履和配件
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-80 bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts?.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <div className="aspect-square bg-muted overflow-hidden">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-accent">
                          ${(product.price / 100).toFixed(2)}
                        </span>
                        <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" variant="outline">
                查看所有產品
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Features */}
      <section className="bg-muted/50 py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">快速配送</h3>
              <p className="text-muted-foreground">
                全台灣免運費，快速安全送達
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">品質保證</h3>
              <p className="text-muted-foreground">
                100% 正品，通過嚴格品質檢驗
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">30 天退貨</h3>
              <p className="text-muted-foreground">
                不滿意即可退貨，無需提供理由
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">安全購物</h3>
              <p className="text-muted-foreground">
                多種支付方式，安全加密交易
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-white py-16 md:py-24">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            加入我們的社群
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            訂閱我們的 LINE 群組，獲取最新產品資訊、優惠活動和獨家折扣。
          </p>
          <Link href="/line-group">
            <Button size="lg" className="bg-white text-accent hover:bg-white/90">
              加入 LINE 群組
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">關於 SoleVibe</h4>
              <p className="text-white/70 text-sm">
                提供最優質的鞋類和配件，讓每一步都充滿風格。
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">快速連結</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><Link href="/products" className="hover:text-white transition">產品</Link></li>
                <li><Link href="/about" className="hover:text-white transition">關於</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">聯絡</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">客服</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>電話: +886-2-1234-5678</li>
                <li>Email: support@solevibe.com</li>
                <li>營業時間: 09:00-18:00</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">追蹤我們</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#" className="hover:text-white transition">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition">Instagram</a></li>
                <li><Link href="/line-group" className="hover:text-white transition">LINE</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70">
            <p>&copy; 2026 SoleVibe. 版權所有。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
