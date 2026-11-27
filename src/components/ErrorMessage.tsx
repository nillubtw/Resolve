export function ErrorMessage({ children }: { children: React.ReactNode }) {
  return <p role="alert" className="error-message my-3">{children}</p>
}
