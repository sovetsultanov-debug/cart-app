import TodoApp from "./components/TodoApp";
import Cart from "./components/Cart";
import Header from "./components/Header";
import NameFrom from "./components/NameFrom";
import Counter from "./components/Counter";
import Button from "./components/Button";
import UserCard from "./components/UserCard";

export default function Home() {
  return (
    <main>
      <h1>my  shop</h1>
      <Button />
      <Button />
      <UserCard name="Uson" age={20} />
      <UserCard name="Kanat" age={20} /> 
      <Counter />
      <NameFrom />
      <Header/>
      <Cart />
      <TodoApp />
        </main>
  );
}