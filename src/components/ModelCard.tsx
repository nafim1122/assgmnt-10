import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import placeholderImg from "@/assets/ai-model-placeholder.jpg";

interface ModelCardProps {
  id: string;
  name: string;
  framework: string;
  useCase: string;
  image: string;
  purchased?: number;
}

export function ModelCard({ id, name, framework, useCase, image, purchased }: ModelCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-glow transition-all duration-300 group">
      <CardHeader className="p-0">
        <div className="aspect-video overflow-hidden">
          <img
            src={image || placeholderImg}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.src = placeholderImg;
            }}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{name}</h3>
        <div className="flex gap-2 mb-2">
          <Badge variant="secondary">{framework}</Badge>
          <Badge variant="outline">{useCase}</Badge>
        </div>
        {purchased !== undefined && (
          <p className="text-sm text-muted-foreground">Purchased {purchased} times</p>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link to={`/models/${id}`} className="w-full">
          <Button className="w-full">View Details</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
