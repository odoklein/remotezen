import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Send, Heart, MessageCircle, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  author: string;
  content: string;
  timestamp: Date;
  likes: number;
}

const Community = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      author: "Sophie 🌸",
      content: "Premier jour de télétravail depuis ma nouvelle installation ! Mon petit coin bureau face à la fenêtre me rend super productive 💻✨",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      likes: 12
    },
    {
      id: 2,
      author: "Marcus 🎯",
      content: "Astuce du jour : je mets mon téléphone dans une autre pièce pendant mes sessions de focus. Ça change tout ! 📱❌",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      likes: 8
    },
    {
      id: 3,
      author: "Léa ☕",
      content: "Qui d'autre fait sa pause café en même temps que ses collègues en visio ? C'est devenu notre petit rituel quotidien 😂",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      likes: 15
    }
  ]);

  const [newMessage, setNewMessage] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [email, setEmail] = useState("");
  const [messageId, setMessageId] = useState(4);

  const addMessage = () => {
    if (newMessage.trim() && authorName.trim()) {
      const message: Message = {
        id: messageId,
        author: authorName.trim(),
        content: newMessage.trim(),
        timestamp: new Date(),
        likes: 0
      };
      setMessages([message, ...messages]);
      setNewMessage("");
      setAuthorName("");
      setMessageId(messageId + 1);
      
      toast({
        title: "Message publié ! 🎉",
        description: "Ton message a été ajouté au mur de la communauté.",
      });
    }
  };

  const likeMessage = (id: number) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, likes: msg.likes + 1 } : msg
    ));
  };

  const subscribeNewsletter = () => {
    if (email.includes('@')) {
      toast({
        title: "Merci ! 💌",
        description: "Tu vas recevoir nos meilleurs tips pour le télétravail.",
      });
      setEmail("");
    } else {
      toast({
        title: "Email invalide 😅",
        description: "Vérifie ton adresse email s'il te plaît.",
        variant: "destructive"
      });
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "À l'instant";
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays} jour${diffInDays > 1 ? 's' : ''}`;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-zen bg-clip-text text-transparent">
            Notre communauté zen 👥
          </h1>
          <p className="text-xl text-muted-foreground">
            Partage tes expériences, reçois des conseils et connecte-toi avec d'autres télétravailleurs !
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Message Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">✍️</span>
                  Partage ton expérience
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Ton nom (ou pseudo) ✨"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="rounded-full"
                />
                <Textarea
                  placeholder="Raconte-nous ta journée, partage une astuce, pose une question... 💭"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="rounded-2xl min-h-[120px] resize-none"
                />
                <Button
                  onClick={addMessage}
                  className="w-full rounded-full"
                  disabled={!newMessage.trim() || !authorName.trim()}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Publier mon message
                </Button>
              </CardContent>
            </Card>

            {/* Messages Wall */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <MessageCircle className="w-6 h-6" />
                Mur des messages
              </h2>
              
              {messages.map((message) => (
                <Card key={message.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-zen-primary">{message.author}</h3>
                      <span className="text-sm text-muted-foreground">
                        {formatTimeAgo(message.timestamp)}
                      </span>
                    </div>
                    <p className="text-foreground mb-4 leading-relaxed">{message.content}</p>
                    <div className="flex items-center justify-between">
                      <Button
                        onClick={() => likeMessage(message.id)}
                        variant="ghost"
                        size="sm"
                        className="rounded-full text-zen-primary hover:bg-zen-neutral/50"
                      >
                        <Heart className="w-4 h-4 mr-1" />
                        {message.likes}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Newsletter */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-zen-highlight to-zen-accent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <span className="text-2xl">💌</span>
                  Newsletter
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-white/90 text-sm">
                  Reçois chaque semaine nos meilleurs tips pour un télétravail zen et productif !
                </p>
                <Input
                  placeholder="ton@email.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-full bg-white/20 border-white/30 text-white placeholder:text-white/70"
                />
                <Button
                  onClick={subscribeNewsletter}
                  variant="secondary"
                  className="w-full rounded-full"
                >
                  S'inscrire
                </Button>
              </CardContent>
            </Card>

            {/* Discord/Telegram Links */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🚀</span>
                  Rejoins-nous
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Continue les discussions en temps réel avec la communauté !
                </p>
                <div className="space-y-3">
                  <a
                    href="https://discord.gg/remote-zen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="outline" className="w-full rounded-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Discord Remote Zen
                    </Button>
                  </a>
                  <a
                    href="https://t.me/remotezen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Button variant="outline" className="w-full rounded-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Groupe Telegram
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold mb-4">📊 Communauté</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-2xl font-bold text-zen-primary">1,247</div>
                    <div className="text-muted-foreground">Membres</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-zen-highlight">89</div>
                    <div className="text-muted-foreground">Messages</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
