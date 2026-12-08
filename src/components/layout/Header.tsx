import NavBar from "../navigation/NavBar";
import Logo from "../logo/Logo";

export default function Header() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row p-4 justify-between sm:items-center">
      <Logo />
      <NavBar />
    </header>
  );
}
