import logoImage from "@/assets/Logo.png";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <img src={logoImage} alt="Tervoiq"
      className={`h-8 w-auto ${tone === "dark" ? "brightness-0" : ""}`} />
  );
}
