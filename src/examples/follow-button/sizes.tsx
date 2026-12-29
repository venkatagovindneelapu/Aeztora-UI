"use client";

import { FollowButton } from "@/components/ui/follow-button";

export default function FollowButtonSizes() {
  return (
    <div className="grid grid-cols-[auto_auto] items-center justify-items-start gap-x-3 gap-y-3">
      <FollowButton size="sm" name="Tide reports" />
      <FollowButton size="sm" name="Harbour news" defaultValue="following" />
      <FollowButton name="Tide reports" />
      <FollowButton name="Harbour news" defaultValue="following" />
      <FollowButton size="lg" name="Tide reports" />
      <FollowButton size="lg" name="Harbour news" defaultValue="following" />
      <FollowButton name="Issue 214" words={{ follow: "Watch", following: "Watching", unfollow: "Stop" }} />
      <FollowButton name="Issue 215" defaultValue="following" words={{ follow: "Watch", following: "Watching", unfollow: "Stop" }} />
    </div>
  );
}
