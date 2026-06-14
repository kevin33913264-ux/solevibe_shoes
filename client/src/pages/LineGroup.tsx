import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, MessageCircle } from "lucide-react";

export default function LineGroup() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          返回首頁
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">加入 SoleVibe LINE 群組</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            訂閱我們的 LINE 官方帳號，獲取最新產品資訊、獨家優惠和限時折扣。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* QR Code Section */}
          <Card className="p-8 flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold mb-6">掃描 QR Code</h2>
            <div className="w-64 h-64 bg-muted rounded-lg flex items-center justify-center mb-6">
              <div className="text-center text-muted-foreground">
                <p className="text-lg font-semibold">QR Code</p>
                <p className="text-sm mt-2">掃描加入 LINE 群組</p>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground">
              使用 LINE 應用程式掃描上方 QR Code
            </p>
          </Card>

          {/* Benefits Section */}
          <div className="flex flex-col justify-center space-y-6">
            <h2 className="text-2xl font-bold">加入群組的好處</h2>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">新品上市通知</h3>
                  <p className="text-muted-foreground text-sm">
                    第一時間獲得新品發布資訊
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">獨家折扣碼</h3>
                  <p className="text-muted-foreground text-sm">
                    享受 LINE 群組專屬折扣
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">限時活動</h3>
                  <p className="text-muted-foreground text-sm">
                    參加限時特賣和抽獎活動
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">客服支持</h3>
                  <p className="text-muted-foreground text-sm">
                    透過 LINE 直接與客服溝通
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">會員積點</h3>
                  <p className="text-muted-foreground text-sm">
                    購物累積積點，兌換優惠
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://line.me/R/ti/p/@solevibe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white">
                <MessageCircle className="w-5 h-5 mr-2" />
                立即加入 LINE 群組
              </Button>
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <section className="mt-16 bg-muted/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-6">常見問題</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold mb-2">加入 LINE 群組是免費的嗎？</h3>
              <p className="text-muted-foreground">
                是的，加入完全免費。您只需要有 LINE 帳號即可。
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">我可以退出群組嗎？</h3>
              <p className="text-muted-foreground">
                當然可以。您可以隨時在 LINE 中退出群組。
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">多久會收到訊息？</h3>
              <p className="text-muted-foreground">
                我們通常每週發送 2-3 條訊息。不會過於頻繁打擾您。
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-2">折扣碼如何使用？</h3>
              <p className="text-muted-foreground">
                在結帳時輸入折扣碼即可享受優惠。具體說明會在訊息中提供。
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-12 text-center">
          <h2 className="text-2xl font-bold mb-4">還有其他問題？</h2>
          <p className="text-muted-foreground mb-6">
            歡迎聯絡我們的客服團隊
          </p>
          <Link href="/contact">
            <Button variant="outline" size="lg">
              聯絡我們
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
