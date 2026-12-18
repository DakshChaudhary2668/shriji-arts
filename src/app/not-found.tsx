import { ButtonLink } from "@/components/ui";
export default function NotFound() {
  return (
    <div className="not-found container">
      <p>404 / A little off the path</p>
      <h1>
        Let’s Find
        <br />
        <em>Your Way Home.</em>
      </h1>
      <p>The page you’re looking for has moved or doesn’t exist.</p>
      <ButtonLink href="/">Return Home</ButtonLink>
      <ButtonLink href="/shop" secondary>
        Explore the Collection
      </ButtonLink>
    </div>
  );
}
