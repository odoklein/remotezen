import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Play, Pause, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Tools = () => {
  const { toast } = useToast();
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Todo state
  const [todos, setTodos] = useState<Array<{ id: number; text: string; completed: boolean }>>([]);
  const [newTodo, setNewTodo] = useState("");
  const [todoId, setTodoId] = useState(1);

  // Mood state
  const [selectedMood, setSelectedMood] = useState("");

  const moods = [
    { emoji: "😴", name: "Fatigué", tip: "Prends une pause de 10 minutes et bois un grand verre d'eau ! 💧" },
    { emoji: "😎", name: "Motivé", tip: "C'est le moment parfait pour s'attaquer aux tâches difficiles ! 💪" },
    { emoji: "😤", name: "Stressé", tip: "Respire profondément : inspire 4 sec, retiens 4 sec, expire 4 sec 🌬️" },
    { emoji: "🤔", name: "Concentré", tip: "Mets tes écouteurs et lance une playlist focus ! 🎵" },
    { emoji: "😊", name: "Heureux", tip: "Profite de cette énergie positive pour être créatif ! ✨" }
  ];

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsRunning(false);
            toast({
              title: "Pause terminée ! 🎉",
              description: "C'est le moment de reprendre le travail, bien reposé !",
            });
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, toast]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(20 * 60);
  };

  // Todo logic
  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: todoId, text: newTodo.trim(), completed: false }]);
      setNewTodo("");
      setTodoId(todoId + 1);
    }
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const selectedMoodData = moods.find(mood => mood.emoji === selectedMood);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-zen bg-clip-text text-transparent">
            Tes outils zen 🧰
          </h1>
          <p className="text-xl text-muted-foreground">
            Tout ce qu'il faut pour une journée de télétravail réussie !
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Timer */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">⏰</span>
                Minuteur de pause
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-6xl font-bold mb-6 text-zen-primary">
                {formatTime(timeLeft)}
              </div>
              <div className="flex justify-center gap-4">
                <Button
                  onClick={toggleTimer}
                  size="lg"
                  className="rounded-full px-6"
                >
                  {isRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isRunning ? "Pause" : "Démarrer"}
                </Button>
                <Button
                  onClick={resetTimer}
                  variant="outline"
                  size="lg"
                  className="rounded-full px-6"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </div>
              {isRunning && (
                <p className="text-sm text-muted-foreground mt-4 animate-fade-in">
                  C'est l'heure de la pause ! Lève-toi, étire-toi, respire... 🌱
                </p>
              )}
            </CardContent>
          </Card>

          {/* Todo List */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">📝</span>
                Ma to-do list
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input
                  placeholder="Ajouter une tâche..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  className="rounded-full"
                />
                <Button onClick={addTodo} size="icon" className="rounded-full">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {todos.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    Aucune tâche pour le moment !<br />
                    Commence par en ajouter une ✨
                  </p>
                ) : (
                  todos.map((todo) => (
                    <div key={todo.id} className="flex items-center gap-3 p-3 bg-zen-neutral rounded-lg">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="w-4 h-4 rounded"
                      />
                      <span className={`flex-1 ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {todo.text}
                      </span>
                      <Button
                        onClick={() => removeTodo(todo.id)}
                        variant="ghost"
                        size="icon"
                        className="rounded-full w-8 h-8"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>

          {/* Mood Selector */}
          <Card className="border-0 shadow-lg lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span className="text-2xl">😊</span>
                Sélecteur d'humeur
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-6">
                Comment tu te sens aujourd'hui ? Choisis ton humeur et reçois un conseil personnalisé !
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center mb-6">
                {moods.map((mood) => (
                  <Button
                    key={mood.emoji}
                    onClick={() => setSelectedMood(mood.emoji)}
                    variant={selectedMood === mood.emoji ? "default" : "outline"}
                    className="rounded-full px-6 py-8 text-2xl flex flex-col h-auto"
                  >
                    <span className="text-3xl mb-2">{mood.emoji}</span>
                    <span className="text-sm">{mood.name}</span>
                  </Button>
                ))}
              </div>

              {selectedMoodData && (
                <Card className="bg-gradient-to-r from-zen-highlight to-zen-accent border-0 animate-fade-in">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-3">
                      Tu es {selectedMoodData.name} {selectedMoodData.emoji}
                    </h3>
                    <p className="text-lg">{selectedMoodData.tip}</p>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Tools;
