import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function AddModel() {
  const [name, setName] = useState("");
  const [framework, setFramework] = useState("");
  const [useCase, setUseCase] = useState("");
  const [dataset, setDataset] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.from("models").insert({
        name,
        framework,
        use_case: useCase,
        dataset,
        description,
        image,
        created_by: user?.id,
      });

      if (error) {
        toast.error("Failed to add model");
        console.error(error);
      } else {
        toast.success("Model added successfully!");
        navigate("/models");
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Add New AI Model</CardTitle>
          <CardDescription>Share your AI model with the community</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Model Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g., BERT"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="framework">Framework</Label>
              <Input
                id="framework"
                value={framework}
                onChange={(e) => setFramework(e.target.value)}
                required
                placeholder="e.g., TensorFlow, PyTorch"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="useCase">Use Case</Label>
              <Input
                id="useCase"
                value={useCase}
                onChange={(e) => setUseCase(e.target.value)}
                required
                placeholder="e.g., NLP, Computer Vision"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dataset">Dataset</Label>
              <Input
                id="dataset"
                value={dataset}
                onChange={(e) => setDataset(e.target.value)}
                required
                placeholder="e.g., ImageNet, Wikipedia"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                placeholder="Describe your AI model..."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Image URL</Label>
              <Input
                id="image"
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
                placeholder="https://example.com/model-image.jpg"
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Adding Model..." : "Add Model"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
