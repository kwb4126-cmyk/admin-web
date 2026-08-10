import crypto from "crypto";

export async function getServerSideProps({ req, res }) {
  const state = crypto.randomBytes(16).toString("hex");
  res.setHeader(
    "Set-Cookie",
    `oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600`
  );

  const params = new URLSearchParams({
    client_id: process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || "",
    redirect_uri: process.env.NEXT_PUBLIC_REDIRECT_URI || "",
    response_type: "code",
    scope: "identify guilds.join",
    state,
  });

  return {
    props: {
      authorizeUrl: `https://discord.com/oauth2/authorize?${params.toString()}`,
    },
  };
}

export default function Home({ authorizeUrl }) {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Discord 인증</h1>
      <a href={authorizeUrl} style={{ background: "#5865f2", color: "#fff", padding: "10px 20px", borderRadius: "5px", textDecoration: "none" }}>
        인증하기
      </a>
    </div>
  );
}
