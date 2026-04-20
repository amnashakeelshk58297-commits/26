import Image from "next/image";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Hi, I'm Developer 👨‍💻</h1>
      <p>I build modern web applications using Next.js</p>

      <Image
        src="/profile.jpg"
        alt="profile"
        width={150}
        height={150}
        style={{ borderRadius: "50%" }}
      />

      <h2>Skills</h2>
      <p>Next.js | React | JavaScript</p>
    </div>
  );
}