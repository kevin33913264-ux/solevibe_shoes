import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          返回首頁
        </Link>

        {/* Hero Section */}
        <div className="bg-accent text-white rounded-lg p-12 mb-12">
          <h1 className="text-4xl font-bold mb-4">關於 SoleVibe</h1>
          <p className="text-xl text-white/90">
            我們致力於為每一位顧客提供最優質的鞋履和配件，讓每一步都充滿風格和舒適。
          </p>
        </div>

        {/* Brand Story */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">我們的故事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-muted-foreground mb-4">
                SoleVibe 成立於 2020 年，源於對高質量鞋履的熱情。我們相信，每雙鞋不僅是穿著，更是一種生活態度的表現。
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                從最初的小型工作室，到現在成為台灣領先的線上鞋履零售商，我們始終堅持品質第一的原則。
              </p>
              <p className="text-lg text-muted-foreground">
                我們精心挑選每一款產品，確保每位顧客都能找到適合自己的風格和舒適度。
              </p>
            </div>
            <div className="bg-muted rounded-lg h-80 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p className="text-lg">品牌故事圖片</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">核心價值</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-3 text-accent">品質優先</h3>
              <p className="text-muted-foreground">
                我們只選擇最優質的材料和工藝，確保每一雙鞋都經得起時間考驗。
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-3 text-accent">顧客至上</h3>
              <p className="text-muted-foreground">
                顧客滿意度是我們的首要目標。我們提供 30 天退貨保證和專業客服支持。
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold mb-3 text-accent">持續創新</h3>
              <p className="text-muted-foreground">
                我們不斷追求創新，引進最新的設計趨勢和技術，為顧客帶來驚喜。
              </p>
            </Card>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">我們的團隊</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="overflow-hidden">
                <div className="aspect-square bg-muted flex items-center justify-center">
                  <div className="text-muted-foreground">團隊成員 {i}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1">團隊成員 {i}</h3>
                  <p className="text-sm text-muted-foreground">職位</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-muted/50 rounded-lg p-12 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">10,000+</div>
              <p className="text-muted-foreground">滿意顧客</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">500+</div>
              <p className="text-muted-foreground">優質產品</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">6 年</div>
              <p className="text-muted-foreground">行業經驗</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <p className="text-muted-foreground">客服支持</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-2xl font-bold mb-4">開始您的 SoleVibe 之旅</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            探索我們的完整產品系列，找到適合您的完美鞋履。
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white">
              開始購物
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
