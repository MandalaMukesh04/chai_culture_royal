export default function Signup() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! You’ve joined the royal waitlist ☕");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: "0.5rem",
        marginBottom: "1.5rem"
      }}
    >
      <input
        type="email"
        placeholder="Join the royal waitlist"
        required
        style={{ flex: 1 }}
      />

      <button type="submit">Notify Me</button>
    </form>
  );
}
