import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Upload } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

const INDUSTRIES = ["农场", "民宿", "营地", "村咖", "非遗手作", "策划运营", "技术AI"] as const;
const PROOF_TYPES = ["xiaohongshu", "douyin", "meituan", "license"] as const;

export default function CoCreatorApply() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    industry: INDUSTRIES[0],
    title: "",
    tagline: "",
    story: "",
    proofType: PROOF_TYPES[3],
  });
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitMutation = trpc.coCreators.submitApplication.useMutation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }

    if (!formData.name || !formData.title || !formData.story) {
      toast.error("请填写所有必填字段");
      return;
    }

    if (!file) {
      toast.error("请上传资质证明");
      return;
    }

    setIsSubmitting(true);
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = reader.result as string;
        
        await submitMutation.mutateAsync({
          name: formData.name,
          industry: formData.industry as typeof INDUSTRIES[number],
          title: formData.title,
          tagline: formData.tagline,
          story: formData.story,
          proofImageBase64: base64,
          proofType: formData.proofType as typeof PROOF_TYPES[number],
        });

        toast.success("申请已提交，等待审核");
        setLocation("/");
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("提交失败，请重试");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="with-bottom-nav">
      <div className="bg-gradient-to-r from-[#7a9a65] to-[#a8c090] text-white py-6 px-4">
        <div className="flex items-center gap-3">
          <button onClick={() => setLocation("/co-creators")} className="hover:opacity-80">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-2xl font-bold">申请成为共创者</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {!isAuthenticated && (
          <Card className="p-4 mb-6 bg-[#e8f0e0] border-[#7a9a65]">
            <p className="text-sm text-foreground mb-3">申请前需要登录</p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="w-full bg-[#7a9a65] hover:bg-[#5a7a45]"
            >
              登录
            </Button>
          </Card>
        )}

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">姓名 *</label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="请输入您的姓名"
                disabled={!isAuthenticated}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">行业 *</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                disabled={!isAuthenticated}
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">职位 *</label>
              <Input
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="如：创始人、运营负责人"
                disabled={!isAuthenticated}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">一句话介绍</label>
              <Input
                name="tagline"
                value={formData.tagline}
                onChange={handleInputChange}
                placeholder="用一句话介绍您的项目"
                disabled={!isAuthenticated}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">创业故事 *</label>
              <Textarea
                name="story"
                value={formData.story}
                onChange={handleInputChange}
                placeholder="分享您的创业经历和经验（至少50字）"
                rows={6}
                disabled={!isAuthenticated}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">资质证明类型 *</label>
              <select
                name="proofType"
                value={formData.proofType}
                onChange={handleInputChange}
                disabled={!isAuthenticated}
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="xiaohongshu">小红书账号</option>
                <option value="douyin">抖音账号</option>
                <option value="meituan">美团商家</option>
                <option value="license">营业执照</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">资质证明 *</label>
              <div className="border-2 border-dashed border-[#7a9a65] rounded-lg p-6 text-center">
                <Upload className="mx-auto mb-2 text-[#7a9a65]" size={32} />
                <p className="text-sm text-muted-foreground mb-3">
                  {file ? `已选择: ${file.name}` : "点击或拖拽上传截图证明"}
                </p>
                <input
                  type="file"
                  onChange={handleFileChange}
                  accept="image/*"
                  disabled={!isAuthenticated}
                  className="hidden"
                  id="file-input"
                />
                <label htmlFor="file-input">
                  <Button
                    type="button"
                    variant="outline"
                    className="cursor-pointer"
                    disabled={!isAuthenticated}
                    asChild
                  >
                    <span>选择文件</span>
                  </Button>
                </label>
              </div>
            </div>

            <Button
              type="submit"
              disabled={!isAuthenticated || isSubmitting}
              className="w-full bg-[#7a9a65] hover:bg-[#5a7a45]"
            >
              {isSubmitting ? "提交中..." : "提交申请"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
