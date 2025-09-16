import Poll from "@/components/Poll";

export default function Home() {
  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/poll-bg.jpg')" }}
    >
      <Poll />
    </div>
  );
}
