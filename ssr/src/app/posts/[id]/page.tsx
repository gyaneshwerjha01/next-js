export async function generateStaticParams() {
  const posts = ["1", "2", "3", "5"];

  return posts.map((id) => ({
    id: id,
  }));
}

async function getPost(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <div>
      <h1>generateStaticParams</h1>
      <div>
        <span>ID : {id}</span>
        <h2>{post.title}</h2>
        <p>{post.body}</p>
      </div>
    </div>
  );
}
