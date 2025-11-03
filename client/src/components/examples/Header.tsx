import Header from "../Header";

export default function HeaderExample() {
  return (
    <Header
      userName="Sarah Johnson"
      onLogout={() => console.log("Logout triggered")}
    />
  );
}
