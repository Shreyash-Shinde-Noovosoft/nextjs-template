"use client";

import { trpc } from "@/server/api/client";

export default function Home() {
  const hello = trpc.example.hello.useQuery({
    text: "Shreyash",
  });

  return <div>{hello.data?.greeting}</div>;
}