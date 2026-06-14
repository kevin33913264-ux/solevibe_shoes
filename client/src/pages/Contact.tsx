import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ArrowLeft, Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("感謝您的來信，我們會盡快回覆");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    },
    onError: (error) => {
      toast.error(error.message || "提交失敗，請稍後重試");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline mb-8">
          <ArrowLeft className="w-4 h-4" />
          返回首頁
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">聯絡我們</h1>
          <p className="text-muted-foreground text-lg">
            有任何問題或建議？我們很樂意聽取您的意見。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">電話</h3>
                  <p className="text-muted-foreground">+886-2-1234-5678</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    週一至週五 09:00-18:00
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">電子郵件</h3>
                  <p className="text-muted-foreground">support@solevibe.com</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    24 小時內回覆
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">地址</h3>
                  <p className="text-muted-foreground">
                    台北市信義區信義路五段 100 號
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      姓名 *
                    </label>
                    <Input
                      type="text"
                      placeholder="您的姓名"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      電子郵件 *
                    </label>
                    <Input
                      type="email"
                      placeholder="您的電子郵件"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    電話
                  </label>
                  <Input
                    type="tel"
                    placeholder="您的電話號碼"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    主旨 *
                  </label>
                  <Input
                    type="text"
                    placeholder="訊息主旨"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    訊息 *
                  </label>
                  <Textarea
                    placeholder="請輸入您的訊息"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows={6}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={submitMutation.isPending}
                  className="w-full bg-accent hover:bg-accent/90 text-white"
                >
                  {submitMutation.isPending ? "提交中..." : "提交訊息"}
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-8">常見問題</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-bold mb-2">運費多少？</h3>
              <p className="text-muted-foreground">
                全台灣訂單免運費。我們提供快速安全的配送服務。
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">可以退貨嗎？</h3>
              <p className="text-muted-foreground">
                可以。我們提供 30 天無條件退貨保證。
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">多久會收到訂單？</h3>
              <p className="text-muted-foreground">
                通常 3-5 個工作日送達。偏遠地區可能需要更長時間。
              </p>
            </Card>

            <Card className="p-6">
              <h3 className="font-bold mb-2">支援哪些付款方式？</h3>
              <p className="text-muted-foreground">
                我們支援信用卡、轉帳、超商付款等多種方式。
              </p>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
