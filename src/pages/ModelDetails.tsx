import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Edit, Trash2, ShoppingCart } from "lucide-react";
import placeholderImg from "@/assets/ai-model-placeholder.jpg";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function ModelDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [model, setModel] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    if (id) {
      fetchModel();
    }
  }, [id]);

  const fetchModel = async () => {
    const { data, error } = await supabase
      .from("models")
      .select("*, profiles(display_name, email)")
      .eq("id", id)
      .single();

    if (!error && data) {
      setModel(data);
    } else {
      toast.error("Model not found");
      navigate("/models");
    }
    setLoading(false);
  };

  const handlePurchase = async () => {
    if (!user) {
      toast.error("Please login to purchase");
      navigate("/auth");
      return;
    }

    setPurchasing(true);
    try {
      const { error } = await supabase.from("purchases").insert({
        model_id: id,
        user_id: user.id,
      });

      if (error) {
        if (error.message.includes("duplicate")) {
          toast.error("You have already purchased this model");
        } else {
          toast.error("Failed to purchase model");
        }
      } else {
        toast.success("Model purchased successfully!");
        fetchModel(); // Refresh to show updated count
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
    } finally {
      setPurchasing(false);
    }
  };

  const handleDelete = async () => {
    const { error } = await supabase.from("models").delete().eq("id", id);

    if (error) {
      toast.error("Failed to delete model");
    } else {
      toast.success("Model deleted successfully!");
      navigate("/models");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!model) return null;

  const isOwner = user?.id === model.created_by;

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden rounded-t-lg">
            <img
              src={model.image || placeholderImg}
              alt={model.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = placeholderImg;
              }}
            />
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">{model.name}</h1>
              <div className="flex gap-2 mb-4">
                <Badge variant="secondary">{model.framework}</Badge>
                <Badge variant="outline">{model.use_case}</Badge>
              </div>
            </div>
            {isOwner && (
              <div className="flex gap-2">
                <Link to={`/update-model/${id}`}>
                  <Button variant="outline" size="icon">
                    <Edit className="w-4 h-4" />
                  </Button>
                </Link>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Delete Model</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to delete this model? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Dataset</h3>
              <p className="text-lg">{model.dataset}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Description</h3>
              <p className="text-lg">{model.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Created By</h3>
              <p className="text-lg">{model.profiles?.display_name || model.profiles?.email}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-1">Purchase Count</h3>
              <p className="text-lg">Purchased {model.purchased} times</p>
            </div>
          </div>

          {!isOwner && (
            <Button onClick={handlePurchase} disabled={purchasing} className="w-full mt-6" size="lg">
              <ShoppingCart className="w-4 h-4 mr-2" />
              {purchasing ? "Purchasing..." : "Purchase Model"}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
