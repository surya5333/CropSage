import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Users, 
  MessageSquare, 
  ThumbsUp, 
  Share, 
  Plus,
  Search,
  Filter,
  MapPin,
  Calendar,
  Leaf,
  HelpCircle,
  BookOpen,
  Camera,
  Send
} from "lucide-react";

interface CommunityPost {
  id: string;
  author: string;
  authorLocation: string;
  timeAgo: string;
  content: string;
  images?: string[];
  category: "question" | "experience" | "tip" | "success";
  likes: number;
  replies: number;
  tags: string[];
  isLiked?: boolean;
}

interface CommunityHubProps {
  onCreatePost?: (postData: any) => void;
  onLikePost?: (postId: string) => void;
  onReplyToPost?: (postId: string, reply: string) => void;
}

export default function CommunityHub({ onCreatePost, onLikePost, onReplyToPost }: CommunityHubProps) {
  const [activeTab, setActiveTab] = useState<"feed" | "questions" | "tips" | "create">("feed");
  const [searchTerm, setSearchTerm] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostCategory, setNewPostCategory] = useState<"question" | "experience" | "tip" | "success">("question");

  // Mock community data
  const communityPosts: CommunityPost[] = [
    {
      id: "1",
      author: "रमेश शर्मा",
      authorLocation: "Punjab",
      timeAgo: "2 hours ago",
      content: "मैंने गेहूं की नई किस्म HD-3086 लगाई है। क्या किसी ने इसका अनुभव किया है? पैदावार कैसी रही?",
      category: "question",
      likes: 12,
      replies: 8,
      tags: ["wheat", "variety", "punjab"],
      isLiked: false
    },
    {
      id: "2", 
      author: "Priya Patel",
      authorLocation: "Gujarat",
      timeAgo: "4 hours ago",
      content: "Great success with organic cotton farming this season! Used neem-based pesticides and got 20% better yield than last year. Happy to share detailed process with fellow farmers.",
      category: "success",
      likes: 28,
      replies: 15,
      tags: ["cotton", "organic", "success"],
      isLiked: true
    },
    {
      id: "3",
      author: "કિશન પટેલ", 
      authorLocation: "Rajasthan",
      timeAgo: "6 hours ago",
      content: "बाजरे में रस्ट रोग के लक्षण दिख रहे हैं। क्या तुरंत छिड़काव करना चाहिए या कुछ और उपाय है?",
      category: "question",
      likes: 7,
      replies: 12,
      tags: ["bajra", "disease", "urgent"],
      isLiked: false
    },
    {
      id: "4",
      author: "Meera Singh",
      authorLocation: "Haryana", 
      timeAgo: "1 day ago",
      content: "Pro tip: Mix turmeric powder with neem oil for natural fungicide. Works great for tomato plants and completely organic!",
      category: "tip",
      likes: 45,
      replies: 22,
      tags: ["organic", "fungicide", "tomato"],
      isLiked: true
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "question": return <HelpCircle className="h-4 w-4" />;
      case "experience": return <BookOpen className="h-4 w-4" />;
      case "tip": return <Leaf className="h-4 w-4" />;
      case "success": return <ThumbsUp className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "question": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "experience": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200";
      case "tip": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "success": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const handleLikePost = (postId: string) => {
    if (onLikePost) {
      onLikePost(postId);
    } else {
      console.log(`Liked post: ${postId}`);
    }
  };

  const handleCreatePost = () => {
    const postData = {
      content: newPostContent,
      category: newPostCategory,
      author: "Current User",
      tags: []
    };
    
    if (onCreatePost) {
      onCreatePost(postData);
    } else {
      console.log("Created post:", postData);
    }
    
    setNewPostContent("");
    setActiveTab("feed");
  };

  const filteredPosts = communityPosts.filter(post => 
    post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getTabPosts = () => {
    switch (activeTab) {
      case "questions": return filteredPosts.filter(p => p.category === "question");
      case "tips": return filteredPosts.filter(p => p.category === "tip" || p.category === "success");
      default: return filteredPosts;
    }
  };

  return (
    <div className="w-full space-y-6" data-testid="community-hub">
      {/* Community Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Farmer Community
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Connect, share knowledge, and learn from fellow farmers across India
          </p>
        </CardHeader>
      </Card>

      {/* Tab Navigation */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={activeTab === "feed" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("feed")}
              data-testid="tab-feed"
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Community Feed
            </Button>
            <Button
              variant={activeTab === "questions" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("questions")}
              data-testid="tab-questions"
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              Questions
            </Button>
            <Button
              variant={activeTab === "tips" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("tips")}
              data-testid="tab-tips"
            >
              <Leaf className="h-4 w-4 mr-2" />
              Tips & Success
            </Button>
            <Button
              variant={activeTab === "create" ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTab("create")}
              data-testid="tab-create"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create Post
            </Button>
          </div>

          {/* Search Bar */}
          {activeTab !== "create" && (
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search community posts, farmers, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-community"
              />
            </div>
          )}
        </CardHeader>

        <CardContent>
          {/* Create Post Tab */}
          {activeTab === "create" && (
            <div className="space-y-4" data-testid="create-post-form">
              <div>
                <label className="text-sm font-medium">Post Category</label>
                <div className="flex gap-2 mt-2">
                  {(["question", "experience", "tip", "success"] as const).map((category) => (
                    <Button
                      key={category}
                      variant={newPostCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setNewPostCategory(category)}
                      data-testid={`category-${category}`}
                    >
                      {getCategoryIcon(category)}
                      <span className="ml-1 capitalize">{category}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="post-content" className="text-sm font-medium">
                  Share your knowledge or ask a question
                </label>
                <Textarea
                  id="post-content"
                  placeholder="Share your farming experience, ask questions, or give tips to fellow farmers..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="mt-2 min-h-[120px]"
                  data-testid="textarea-post-content"
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={handleCreatePost}
                  disabled={!newPostContent.trim()}
                  data-testid="button-publish-post"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Publish Post
                </Button>
                <Button variant="outline" data-testid="button-add-image">
                  <Camera className="h-4 w-4 mr-2" />
                  Add Image
                </Button>
              </div>
            </div>
          )}

          {/* Community Posts */}
          {activeTab !== "create" && (
            <div className="space-y-4">
              {getTabPosts().length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No posts found matching your criteria</p>
                </div>
              ) : (
                getTabPosts().map((post) => (
                  <Card key={post.id} className="hover-elevate" data-testid={`community-post-${post.id}`}>
                    <CardContent className="p-6">
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback>
                              {post.author.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-medium" data-testid={`author-${post.id}`}>
                              {post.author}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              <span>{post.authorLocation}</span>
                              <span>•</span>
                              <Calendar className="h-3 w-3" />
                              <span>{post.timeAgo}</span>
                            </div>
                          </div>
                        </div>
                        <Badge 
                          className={getCategoryColor(post.category)}
                          data-testid={`category-badge-${post.id}`}
                        >
                          {getCategoryIcon(post.category)}
                          <span className="ml-1 capitalize">{post.category}</span>
                        </Badge>
                      </div>

                      {/* Post Content */}
                      <div className="mb-4">
                        <p className="text-sm leading-relaxed" data-testid={`content-${post.id}`}>
                          {post.content}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Post Actions */}
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center gap-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleLikePost(post.id)}
                            className={post.isLiked ? "text-red-500" : ""}
                            data-testid={`button-like-${post.id}`}
                          >
                            <ThumbsUp className={`h-4 w-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                            {post.likes}
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            data-testid={`button-reply-${post.id}`}
                          >
                            <MessageSquare className="h-4 w-4 mr-1" />
                            {post.replies}
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          data-testid={`button-share-${post.id}`}
                        >
                          <Share className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card data-testid="stat-members">
          <CardContent className="p-4 text-center">
            <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">12,453</p>
            <p className="text-sm text-muted-foreground">Active Members</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-posts">
          <CardContent className="p-4 text-center">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold">3,847</p>
            <p className="text-sm text-muted-foreground">Posts Shared</p>
          </CardContent>
        </Card>

        <Card data-testid="stat-solutions">
          <CardContent className="p-4 text-center">
            <ThumbsUp className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <p className="text-2xl font-bold">2,194</p>
            <p className="text-sm text-muted-foreground">Problems Solved</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}