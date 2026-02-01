async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
    next: { revalidate: 3 },
  });
  return res.json();
}

export default async function SSGPage() {
  const data = await getData();
  const time = new Date().toLocaleTimeString();

  return (
    <div>
      <h1>Static Site Generation</h1>
      <div>
        <p>{time}</p>
        <h2>{data.title}</h2>
      </div>
    </div>
  );
}
