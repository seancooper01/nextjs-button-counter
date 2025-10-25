import Counter from "./components/Counter";

export default function Home () {
  return (
    <main style ={{textAlign: "center", padding: "20px", }}>
      <h1>Button Counter</h1>
      <Counter/>
      <Counter initialCount={5} initialStep={2}/>
    </main>
  );
}


