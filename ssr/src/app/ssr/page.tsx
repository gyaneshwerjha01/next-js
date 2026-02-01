async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
    cache: "no-store",
  });
  return res.json();
}

export default async function SSRPage() {
  const data = await getData();
  const time = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>SSR</h1>
      <div>
        <p>{time}</p>
        <div>{data.title}</div>
      </div>
    </div>
  );
}
