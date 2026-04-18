import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Loader2, Edit, Trash2, Plus, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminPanel() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("articles");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Fetch admin data
  const { data: articles, isLoading: articlesLoading, refetch: refetchArticles } = 
    trpc.admin.getAllArticles.useQuery({ limit: 100 });
  const { data: activities, isLoading: activitiesLoading, refetch: refetchActivities } = 
    trpc.admin.getAllActivities.useQuery({ limit: 100 });
  const { data: coCreators, isLoading: creatorsLoading, refetch: refetchCreators } = 
    trpc.admin.getAllCoCreators.useQuery();

  // Delete mutations
  const deleteArticleMutation = trpc.admin.deleteArticle.useMutation({
    onSuccess: () => {
      toast.success("文章已删除");
      setDeletingId(null);
      refetchArticles();
    },
    onError: (error) => {
      toast.error(`删除失败: ${error.message}`);
    },
  });

  const deleteActivityMutation = trpc.admin.deleteActivity.useMutation({
    onSuccess: () => {
      toast.success("活动已删除");
      setDeletingId(null);
      refetchActivities();
    },
    onError: (error) => {
      toast.error(`删除失败: ${error.message}`);
    },
  });

  const deleteCoCreatorMutation = trpc.admin.deleteCoCreator.useMutation({
    onSuccess: () => {
      toast.success("共创者已删除");
      setDeletingId(null);
      refetchCreators();
    },
    onError: (error) => {
      toast.error(`删除失败: ${error.message}`);
    },
  });

  if (!user || user.role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="flex items-center gap-2 text-red-600 mb-4">
          <AlertCircle size={20} />
          <p>无权限访问</p>
        </div>
        <Button onClick={() => setLocation("/")} className="mt-4">
          返回首页
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-foreground">管理后台</h1>
          <Button onClick={() => setLocation("/")} variant="outline">
            返回首页
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="articles">文章管理</TabsTrigger>
            <TabsTrigger value="activities">活动管理</TabsTrigger>
            <TabsTrigger value="creators">共创者管理</TabsTrigger>
          </TabsList>

          {/* Articles Tab */}
          <TabsContent value="articles" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">文章列表 ({articles?.length || 0})</h2>
              <Button className="gap-2">
                <Plus size={16} /> 新增文章
              </Button>
            </div>

            {articlesLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
              </div>
            ) : articles && articles.length > 0 ? (
              <div className="space-y-3">
                {articles.map((article: any) => (
                  <Card key={article.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          分类: {article.category} · 作者: {article.author}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.info("编辑功能开发中...")}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={deletingId === article.id}
                          onClick={() => {
                            setDeletingId(article.id);
                            deleteArticleMutation.mutate({ id: article.id });
                          }}
                        >
                          {deletingId === article.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">暂无文章</p>
            )}
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">活动列表 ({activities?.length || 0})</h2>
              <Button className="gap-2">
                <Plus size={16} /> 新增活动
              </Button>
            </div>

            {activitiesLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
              </div>
            ) : activities && activities.length > 0 ? (
              <div className="space-y-3">
                {activities.map((activity: any) => (
                  <Card key={activity.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{activity.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          报名人数: {activity.registrationCount || 0} · 
                          开始时间: {activity.startDate ? new Date(activity.startDate).toLocaleDateString() : "待定"}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {activity.description}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.info("编辑功能开发中...")}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={deletingId === activity.id}
                          onClick={() => {
                            setDeletingId(activity.id);
                            deleteActivityMutation.mutate({ id: activity.id });
                          }}
                        >
                          {deletingId === activity.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">暂无活动</p>
            )}
          </TabsContent>

          {/* Co-creators Tab */}
          <TabsContent value="creators" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">共创者列表 ({coCreators?.length || 0})</h2>
              <Button className="gap-2">
                <Plus size={16} /> 新增共创者
              </Button>
            </div>

            {creatorsLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-[#7a9a65]" size={32} />
              </div>
            ) : coCreators && coCreators.length > 0 ? (
              <div className="space-y-3">
                {coCreators.map((creator: any) => (
                  <Card key={creator.id} className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 flex gap-3">
                        {creator.avatar && (
                          <img
                            src={creator.avatar}
                            alt={creator.name}
                            className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                          />
                        )}
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{creator.name}</h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            行业: {creator.industry} · 标签: {creator.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {creator.tagline}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toast.info("编辑功能开发中...")}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={deletingId === creator.id}
                          onClick={() => {
                            setDeletingId(creator.id);
                            deleteCoCreatorMutation.mutate({ id: creator.id });
                          }}
                        >
                          {deletingId === creator.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">暂无共创者</p>
            )}
          </TabsContent>
        </Tabs>

        {/* Info Box */}
        <Card className="mt-8 p-6 bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-2">💡 功能说明</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✅ 删除功能已实现 - 点击删除按钮可立即删除内容</li>
            <li>⏳ 编辑功能开发中 - 敬请期待</li>
            <li>⏳ 创建新内容功能开发中 - 敬请期待</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
