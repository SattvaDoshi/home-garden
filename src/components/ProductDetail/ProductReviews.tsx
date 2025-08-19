import { Star, User } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { Product } from "@/store/slices/productsSlice";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface ProductReviewsProps {
  product: Product;
}

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

const dummyReviews: Review[] = [
  {
    id: "1",
    userId: "user1",
    userName: "Sarah M.",
    rating: 5,
    title: "Perfect fit and amazing quality!",
    comment: "I absolutely love this piece! The fabric is luxurious and the fit is exactly what I expected. Will definitely be ordering more from this brand.",
    date: "2024-01-15",
    verified: true,
  },
  {
    id: "2",
    userId: "user2",
    userName: "Jessica L.",
    rating: 4,
    title: "Great product, fast delivery",
    comment: "Beautiful item, exactly as described. The only reason I'm not giving 5 stars is because it took a bit longer to arrive than expected, but the quality makes up for it.",
    date: "2024-01-10",
    verified: true,
  },
  {
    id: "3",
    userId: "user3",
    userName: "Amanda K.",
    rating: 5,
    title: "Exceeded expectations",
    comment: "This is even better than I imagined! The attention to detail is incredible and it's so comfortable to wear. Highly recommend!",
    date: "2024-01-08",
    verified: false,
  },
];

export const ProductReviews = ({ product }: ProductReviewsProps) => {
  const ratingDistribution = [
    { stars: 5, count: 65, percentage: 65 },
    { stars: 4, count: 25, percentage: 25 },
    { stars: 3, count: 8, percentage: 8 },
    { stars: 2, count: 1, percentage: 1 },
    { stars: 1, count: 1, percentage: 1 },
  ];

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold">Customer Reviews</h2>

      {/* Rating Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Overall Rating */}
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-bold mb-2">{product.rating}</div>
            <RatingStars rating={product.rating} size="lg" className="justify-center mb-2" />
            <p className="text-muted-foreground">Based on {product.reviewCount} reviews</p>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="space-y-2">
          {ratingDistribution.map((rating) => (
            <div key={rating.stars} className="flex items-center gap-2">
              <span className="text-sm w-3">{rating.stars}</span>
              <Star className="w-4 h-4 fill-rose-gold text-rose-gold" />
              <div className="flex-1 bg-muted rounded-full h-2">
                <div
                  className="bg-rose-gold h-2 rounded-full"
                  style={{ width: `${rating.percentage}%` }}
                />
              </div>
              <span className="text-sm text-muted-foreground w-8">{rating.count}</span>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      {/* Write Review Button */}
      <div className="text-center">
        <Button variant="outline" size="lg">
          Write a Review
        </Button>
      </div>

      <Separator />

      {/* Individual Reviews */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Customer Reviews</h3>
        
        {dummyReviews.map((review) => (
          <div key={review.id} className="border border-border rounded-lg p-6 space-y-4">
            {/* Review Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-warm-gray rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{review.userName}</span>
                    {review.verified && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <RatingStars rating={review.rating} size="sm" />
                    <span className="text-sm text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Review Content */}
            <div>
              <h4 className="font-medium mb-2">{review.title}</h4>
              <p className="text-muted-foreground">{review.comment}</p>
            </div>
          </div>
        ))}

        {/* Load More Reviews */}
        <div className="text-center">
          <Button variant="outline">
            Load More Reviews
          </Button>
        </div>
      </div>
    </section>
  );
};