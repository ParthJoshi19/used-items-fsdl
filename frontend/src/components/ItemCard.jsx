import { Link } from "react-router-dom";
import { MapPin, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const ItemCard = ({ item }) => {
  const imageUrl = item?.images?.[0] || "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b";
  const status = item?.status || "pending";

  return (
    <Card className="overflow-hidden border-slate-200/80">
      <div className="aspect-16/10 overflow-hidden bg-slate-100">
        <img src={imageUrl} alt={item?.title || "Listing image"} className="h-full w-full object-cover" />
      </div>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="line-clamp-1">{item?.title || "Untitled item"}</CardTitle>
          <Badge variant={status}>{status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 space-y-2 text-sm text-slate-600">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {item?.location || "Unknown location"}
          </p>
          <p className="flex items-center gap-2 font-semibold text-slate-800">
            <Wallet className="h-4 w-4" />
            Rs. {item?.price ?? "-"}
          </p>
        </div>
        <Link to={`/items/${item?._id || "demo"}`}>
          <Button variant="default" className="w-full">
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ItemCard;
