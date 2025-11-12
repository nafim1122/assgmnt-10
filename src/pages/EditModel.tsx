import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function EditModel() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [framework, setFramework] = useState("");
  const [useCase, setUseCase] = useState("");
  const [dataset, setDataset] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchModel();
  }, [id]);

  const fetchModel = async () => {
    const { data, error } = await supabase.from("models").select("*").eq("id", id).single();

    if (!error && data) {
      if (data.created_by !== user?.id) {
        toast.error("You don't have permission to edit this model");
        navigate("/models");
        return;
      }
      setName(data.name);
      setFramework(data.framework);
      setUseCase(data.use_case);
      setDataset(data.dataset);
      setDescription(data.description);
      setImage(data.image);
    } else {
      toast.error("Model not found");
      navigate("/models");
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const { error } = await supabase
        .from("models")
        .update({
          name,
          framework,
          use_case: useCase,
          dataset,
          description,
          image,
        })
        .eq("id", id);

      if (error) {
        toast.error("Failed to update model");
      } else {
        toast.success("Model updated successfully!");
        navigate(`/models/${id}`);
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Edit AI Model</CardTitle>
          <CardDescription>Update your AI model details</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Model Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="framework">Framework</Label>
              <Input id="framework" value={framework} onChange={(e) => setFramework(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="useCase">Use Case</Label>
              <Input id="useCase" value={useCase} onChange={(e) => setUseCase(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dataset">Dataset</Label>
              <Input id="dataset" value={dataset} onChange={(e) => setDataset(e.target.value)} required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Image URL</Label>
              <Input id="image" type="url" value={image} onChange={(e) => setImage(e.target.value)} required />
            </div>

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? "Saving Changes..." : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
