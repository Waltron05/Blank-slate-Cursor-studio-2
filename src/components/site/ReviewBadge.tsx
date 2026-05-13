const ReviewBadge = () => (
  <div className="bg-card border border-border rounded-full shadow-soft px-6 py-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
    <span className="text-muted-foreground">
      Our clients say:
    </span>
    <span className="font-semibold">Excellent</span>
    <div className="flex items-center gap-0.5 text-mint text-base">
      {"★★★★★".split("").map((s, i) => (
        <span key={i}>{s}</span>
      ))}
    </div>
    <span className="font-semibold">4.97 out of 5</span>
    <span className="text-muted-foreground hidden sm:inline">based on 601 client reviews</span>
    <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
      Verified by
      <span className="bg-foreground text-background px-2 py-0.5 rounded-full">✓ trusted</span>
    </span>
  </div>
);

export default ReviewBadge;
